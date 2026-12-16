import { CollectionViewer } from "@angular/cdk/collections";
import { CdkVirtualScrollViewport } from "@angular/cdk/scrolling";
import { DataSource } from "@angular/cdk/table";
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  Signal,
  ViewChild,
  WritableSignal,
  computed,
  effect,
  inject,
  untracked,
} from "@angular/core";
import { Entity } from "@app/core/services";
import {
  BehaviorSubject,
  Observable,
  ReplaySubject,
  Subject,
  Subscription,
  combineLatest,
  of,
} from "rxjs";
import * as ops from "rxjs/operators";
import { BaseCard } from "../base-card.component";

import { signal } from "@angular/core";
import { form } from "@angular/forms/signals";
import { GlobalSettingStore } from "@app/core/signal-store/global-settings.store";
import { hexValidator } from "@app/core/validation";
import { faCheck, faSpinner, faGear } from "@fortawesome/free-solid-svg-icons";
import { ToastComponent } from "@lib/flow/toast/toast.component";
import { HotToastService } from "@ngxpert/hot-toast";
import { EntityNavService } from "../entity-nav.services";
import { HexStringSyncService } from "../hex-string-sync.service";
import { HexViewThemeEnum } from "@app/core/signal-store/global-state.types";
import { COLOUR_SET, DIM_COLOURS } from "@app/core/colours";

/** Data for a row of a 16-byte wide hexdump */
interface HexRow {
  address: number;
  hex: string[];
  ascii: string[];
}

// How many pages to request from the server per viewable page.
const PAGES_PER_PAGE = 200;
// Max number of bytes to get per request
const REQUEST_SIZE = 8192;
// Max bytes per viewable page
const BYTES_PER_PAGE = REQUEST_SIZE * PAGES_PER_PAGE;
// Number of bytes in one row
const ROW_WIDTH_BYTES = 16;

export class HexBinaryDataSource extends DataSource<HexRow> {
  // How many bytes per row.
  // Each row in a returned request covers 16 bytes
  private chunkSize = REQUEST_SIZE / ROW_WIDTH_BYTES;

  /** Chunk cache for fetched hex values */
  private cachedData: HexRow[];

  private attemptedFetchChunk = new Set<number>();
  private loadedByteCount = 0;
  private subscription = new Subscription();

  private pendingRequests = 0;
  loadingChunkSignal: WritableSignal<boolean> = signal(false);

  dataStream$: BehaviorSubject<(HexRow | undefined)[]>;

  /** Captures whether file contents for this binary actually exist. */
  fileAvailable$ = new ReplaySubject<boolean>(1);

  constructor(
    private entityService: Entity,
    private sha256: string,
    private fileSize: number,
    private offset: number,
  ) {
    super();
    // This is a sparse array by default in Firefox/Chrome, so this
    // doesn't allocate data initially
    this.cachedData = Array.from<HexRow>({
      length: fileSize / ROW_WIDTH_BYTES,
    });
    this.dataStream$ = new BehaviorSubject<(HexRow | undefined)[]>(
      this.cachedData,
    );
  }

  connect(collectionViewer: CollectionViewer): Observable<HexRow[]> {
    this.subscription.add(
      collectionViewer.viewChange
        .pipe(ops.debounceTime(200))
        .subscribe((range) => {
          const startChunk = this.getChunkForIndex(range.start);
          const endChunk = this.getChunkForIndex(range.end - 1);
          for (let i = startChunk; i <= endChunk; i++) {
            this.fetchChunk(i);
          }
        }),
    );
    return this.dataStream$;
  }

  disconnect(): void {
    this.subscription.unsubscribe();
  }

  private getChunkForIndex(index: number): number {
    return Math.floor(index / this.chunkSize);
  }

  /** Returns a list of hexadecimal for the specified range. Pages must be loaded. */
  getHexForRange(range: PositiveIntegerRange): string[] {
    const data = [];
    for (let byteIndex = range.start; byteIndex <= range.end; byteIndex++) {
      // Current byte index on this page.
      const pageByteIndex = byteIndex % BYTES_PER_PAGE;
      // Get the correct row on this page.
      const byteRow = Math.floor(pageByteIndex / ROW_WIDTH_BYTES);
      // find how far within the row the byte is.
      const byteRowIndex = pageByteIndex % ROW_WIDTH_BYTES;
      // Ensure that getting the row works between different pages.
      const byte = this.cachedData[byteRow].hex[byteRowIndex];
      data.push(byte);
    }

    return data;
  }

  getLoadedByteCount(): number {
    return this.loadedByteCount;
  }

  getPendingRequests(): number {
    return this.pendingRequests;
  }

  private incrementPendingRequests() {
    this.pendingRequests++;
    this.loadingChunkSignal.set(true);
  }

  private decrementPendingRequests() {
    this.pendingRequests--;
    if (this.pendingRequests < 0) {
      this.pendingRequests = 0;
    }
    this.loadingChunkSignal.set(this.pendingRequests != 0);
  }

  fetchChunk(chunkId: number) {
    if (this.attemptedFetchChunk.has(chunkId)) {
      return;
    }
    this.attemptedFetchChunk.add(chunkId);

    this.incrementPendingRequests();

    this.entityService
      .hexview(this.sha256, {
        offset: this.offset + chunkId * REQUEST_SIZE,
        max_bytes_to_read: REQUEST_SIZE,
        shortform: false,
      })
      .pipe(
        ops.first(),
        ops.catchError((e) => {
          this.attemptedFetchChunk.delete(chunkId);
          this.decrementPendingRequests();
          throw e;
        }),
      )
      .subscribe((s) => {
        this.decrementPendingRequests();

        if (s) {
          if (this.loadedByteCount === 0) {
            this.fileAvailable$.next(true);
          }

          this.loadedByteCount += s.hex_strings
            .map((data) => data.ascii.length)
            .reduce((x, y) => x + y, 0);

          const editedData = s.hex_strings.map((data) => {
            return {
              address: data.address,
              hex: data.hex,
              ascii: data.ascii.split(""),
            };
          });
          this.cachedData.splice(
            chunkId * this.chunkSize,
            s.hex_strings.length,
            ...(editedData as [HexRow]),
          );
          this.dataStream$.next(this.cachedData);
        } else {
          console.warn("Hexview: fetch for chunk", chunkId, "failed!");
          if (this.loadedByteCount === 0) {
            // Our first request failed - the server is likely unable to provide us with
            // any binary contents for this file, so bail:
            this.fileAvailable$.next(false);
          }
        }
      });
  }
}

export class PositiveIntegerRange {
  constructor(
    public start: number,
    public end: number,
  ) {}

  contains(num: number): boolean {
    if (this.start < 0 || this.end < 0) {
      // Special case where the user doesn't have anything
      // selected.
      return false;
    }
    return num >= this.start && num <= this.end;
  }
}

@Component({
  selector: "azec-hexview",
  templateUrl: "./hexview.component.html",
  styleUrls: ["./hexview.component.css"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class HexviewComponent extends BaseCard implements OnInit, OnDestroy {
  private toastrService = inject(HotToastService);
  private entityService = inject(Entity);
  private host = inject(ElementRef);
  protected hexStringSyncService = inject(HexStringSyncService);

  /* The viewer is limited to 25MB due to a limitation with infinite scroll */
  help = `
This panel displays the raw binary file in 'hex' format, which is nicer to look at than ones and zeroes.

The rightmost column also displays the corresponding ascii character for each byte of data.

This viewer is limited to only the first ~25MB of a file.

Ctrl-C will copy selected hexadecimal.`;

  /** Constant for how many pixels high each row is. */
  protected ROW_HEIGHT = 20;

  protected spinnerIcon = faSpinner;
  protected checkIcon = faCheck;
  protected settingsIcon = faGear;
  private store = inject(GlobalSettingStore);

  hexViewReady$ = new ReplaySubject<boolean>(1);

  sha256: string;
  summarySub: Subscription;

  @ViewChild("hexViewport", { read: CdkVirtualScrollViewport })
  viewport: CdkVirtualScrollViewport;

  private selectStartPoint = -1;
  private range = new PositiveIntegerRange(-1, -1);
  protected rangeSignal: WritableSignal<PositiveIntegerRange> = signal(
    this.range,
  );
  protected isDragging = false;

  ds: HexBinaryDataSource | undefined = undefined;
  private dsSubscription: Subscription | undefined;
  private fileAvailableSubscription: Subscription | undefined;
  /* Divides up the source data if too big to avoid overwhelming the browser */
  protected pageIndex$ = new BehaviorSubject<number>(0);
  protected totalPagesSignal: WritableSignal<number> = signal(0);

  protected dsOffset$ = new BehaviorSubject<number>(0);

  offsetFormModel: WritableSignal<{ offsetGoto: string }> = signal({
    offsetGoto: "",
  });
  offsetForm = form(this.offsetFormModel);

  protected hexScrollViewPortWidth: Signal<string> = computed(() => {
    switch (this.store.hexViewGroupingSize()) {
      case "1":
        return "76ch";
      case "2":
        return "70ch";
      case "4":
        return "66ch";
      case "16":
        return "64ch";
    }
    return "70ch";
  });
  protected hexDigitClass: Signal<string> = computed(() => {
    switch (this.store.hexViewGroupingSize()) {
      case "1":
        return "hex-digit-1";
      case "2":
        return "hex-digit-2";
      case "4":
        return "hex-digit-4";
      case "16":
        return "hex-digit-16";
    }
    return "hex-digit-2";
  });

  protected loadedBytesSignal: WritableSignal<number> = signal(0);
  protected totalBytesSignal: WritableSignal<number> = signal(0);

  private resizeObs?: ResizeObserver;
  protected entityNavService = inject(EntityNavService);

  constructor() {
    super();

    // Jump and highlight selected bytes from feature page select.
    effect(() => {
      const selectedDataStreamId = this.entityNavService.selectedDataTab();
      untracked(() => {
        // Select and jump to appropriate offset.
        let offsetLocation = -1;
        let lengthOfSelect = -1;
        if (
          selectedDataStreamId?.startLocation !== undefined &&
          selectedDataStreamId?.startLocation !== null
        ) {
          offsetLocation = selectedDataStreamId?.startLocation;
          if (
            selectedDataStreamId?.endLocation !== undefined &&
            selectedDataStreamId?.endLocation !== null
          ) {
            lengthOfSelect = selectedDataStreamId?.endLocation - offsetLocation;
            if (lengthOfSelect < 0) {
              lengthOfSelect = 1;
            }
          }
        }
        if (offsetLocation >= 0) {
          this.jumpAndSelectBytes([offsetLocation, lengthOfSelect]);
        }
      });
    });
  }

  ngOnInit(): void {
    // Force the hexview to automatically resize when the height of the element
    // changes
    this.resizeObs = new ResizeObserver((_entries) => {
      this.viewport?.checkViewportSize();
    });

    this.resizeObs.observe(this.host.nativeElement);
    // Keep the hex offset up to date.
    this.hexStringSyncService.HexOffsetSignal.set(-1);
  }

  ngOnDestroy(): void {
    this.summarySub?.unsubscribe();
    this.dsSubscription?.unsubscribe();
    this.resizeObs?.disconnect();
  }

  /** Scrolls to the specified row in the current chunk. */
  private scrollToRow(row: number): Observable<(HexRow | undefined)[]> {
    if (this.viewport === undefined || this.viewport === null) {
      // Viewport isn't ready can't scroll down to it.
      return of(undefined);
    }
    this.viewport?.scrollToIndex(row);

    // Allow observing the loading of this row
    return this.ds.dataStream$.pipe(
      ops.filter((data) => data[row] != undefined),
      ops.first(),
    );
  }

  /** Scrolls to the row containing the specified offset, moving pages if required. */
  focusRow(offset: number): Observable<(HexRow | undefined)[]> {
    const rangedOffset = Math.min(offset, this.totalBytesSignal());
    const pageNumber = Math.trunc(rangedOffset / BYTES_PER_PAGE);
    const relativeOffset = rangedOffset - pageNumber * BYTES_PER_PAGE;
    const row = Math.trunc(relativeOffset / ROW_WIDTH_BYTES);

    if (pageNumber != this.pageIndex$.value) {
      this.pageIndex$.next(pageNumber);

      const result = new Subject<(HexRow | undefined)[]>();

      // We want to always subscribe to this (it only fires once) to actually force scrollToRow to get called
      // We also don't want to subscribe to this multiple times to avoid calling scrollToRow multiple times
      this.dsOffset$
        .pipe(
          ops.filter((x) => x === pageNumber),
          ops.first(),
          // Wait for the first row to be available
          ops.mergeMap((_) =>
            this.ds.dataStream$.pipe(
              ops.filter((data) => data[0] != undefined),
              ops.first(),
            ),
          ),
          ops.mergeMap((_) => this.scrollToRow(row)),
        )
        .subscribe((rows) => {
          result.next(rows);
        });

      return result;
    } else {
      return this.scrollToRow(row);
    }
  }

  protected handleDrag(offset: number) {
    if (!this.isDragging) {
      return;
    }

    this.selectBytes(this.selectStartPoint, offset);
  }

  protected stopDrag(offset: number) {
    this.selectBytes(this.selectStartPoint, offset);
    this.isDragging = false;
  }

  protected startDrag(offset: number) {
    this.selectBytes(offset, offset);
    this.selectStartPoint = offset;
    this.isDragging = true;
  }

  protected clearDrag() {
    this.selectBytes(-1, -1);
  }

  protected hexValidator(event: Event) {
    hexValidator(event, 8);
  }

  protected previousPage() {
    this.pageIndex$.next(Math.max(this.pageIndex$.value - 1, 0));
  }

  protected nextPage() {
    this.pageIndex$.next(
      Math.min(this.pageIndex$.value + 1, this.totalPagesSignal() - 1),
    );
  }

  protected firstPage() {
    this.pageIndex$.next(0);
  }

  protected lastPage() {
    this.pageIndex$.next(this.totalPagesSignal() - 1);
  }

  protected jumpAndSelectBytes([offset, length]: [number, number]) {
    // Inner subscription is a one-shot
    this.focusRow(offset).subscribe(() => {
      // Let the table settle
      setTimeout(() => {
        this.selectBytes(offset, offset + length - 1);
      }, 50);
    });
  }

  /** Selects a range of bytes. */
  selectBytes(start: number, end: number) {
    const lower = Math.min(start, end);
    const higher = Math.max(start, end);

    if (this.range.start == lower && this.range.end == higher) {
      // No update to make!
      return;
    }

    this.range = new PositiveIntegerRange(lower, higher);
    this.rangeSignal.set(this.range);
  }

  protected jumpToOffset() {
    let jumpOffset = this.offsetFormModel().offsetGoto as string;
    if (jumpOffset.startsWith("0x") || jumpOffset.startsWith("0X")) {
      jumpOffset = jumpOffset.substring(2);
    }

    this.focusRow(parseInt(jumpOffset, 16));
    this.offsetFormModel.update((v) => ({ ...v, offsetGoto: "" }));
  }

  protected handleCopy(event: KeyboardEvent) {
    if (event.ctrlKey && event.key == "c") {
      // Get text for region
      console.error(this.range);
      const hex = this.ds.getHexForRange(this.range).join("");

      // Attempt to insert this content into the browser clipboard
      // For obvious reasons, browsers limit how and where this can
      // happen, so we try to capture both possibilities here
      navigator.clipboard.writeText(hex).then(
        (_value) => {
          console.log("Hex copy succeeded.");
          this.toastrService.show(ToastComponent, {
            data: {
              toastType: "toast-copy",
              title: "Copied data!",
              message: "Copied selected data as hex.",
            },
            duration: 1000,
          });
        },
        (reason) => {
          console.log("Hex copy failed:", reason);
          this.toastrService.show(ToastComponent, {
            data: {
              toastType: "toast-warning",
              title: "Failed to copy data",
              message: "Your browser blocked the copy operation",
            },
            duration: 1000,
          });
        },
      );

      // Disable any native browser copy
      event.preventDefault();
    }
  }

  protected override onEntityChange() {
    this.summarySub?.unsubscribe();
    this.summarySub = combineLatest([
      this.entity.summary$,
      this.entity.hasContent$,
      this.pageIndex$,
    ]).subscribe(([obs, hasContent, pageIndex]) => {
      if (hasContent) {
        this.viewport?.scrollToIndex(0, "instant");

        this.totalBytesSignal.set(obs.file_size);
        this.totalPagesSignal.set(Math.ceil(obs.file_size / BYTES_PER_PAGE));

        const offset = pageIndex * BYTES_PER_PAGE;
        let size = BYTES_PER_PAGE;

        if (offset + size > obs.file_size) {
          size = obs.file_size - offset;
        }

        this.ds = new HexBinaryDataSource(
          this.entityService,
          obs.sha256,
          size,
          offset,
        );
        this.dsOffset$.next(pageIndex);

        this.fileAvailableSubscription?.unsubscribe();
        this.fileAvailableSubscription = this.ds.fileAvailable$.subscribe(
          (value) => {
            if (!value) {
              // No file is available - bubble this up
              this.hexViewReady$.next(false);
            }
          },
        );

        this.dsSubscription?.unsubscribe();
        this.dsSubscription = this.ds.dataStream$.subscribe((value) => {
          this.loadedBytesSignal.set(this.ds.getLoadedByteCount());
          // Once data is ready, propagate that up to the loading card
          if (value) {
            this.hexViewReady$.next(true);

            // Force the viewport to render the correct number of rows
            // based on the height of the card
            setTimeout(() => {
              if (this.viewport) {
                this.viewport.checkViewportSize();
              }
            }, 50);
          } else {
            // If binary e.g. deleted from storage
            this.hexViewReady$.next(false);
          }
        });
        this.ds.fetchChunk(0);
      } else {
        this.hexViewReady$.next(false);
      }
    });
  }

  // Call users settings for the preference
  protected determineHexCase(hex: string): string {
    if (this.store.hexViewUppercase()) {
      return hex.toUpperCase();
    }
    return hex.toLowerCase();
  }

  // Defined custom colours for hex viewer. You need to use tailwind specified colours
  // https://tailwindcss.com/docs/color#using-a-custom-value

  protected hexDimOffsetChange(currentKey: string, offset: number): string {
    // TODO USE THIS TOMORROW
    const keys = Object.keys(DIM_COLOURS);
    const index = keys.indexOf(currentKey);
    const clamp = Math.max(0, Math.min(keys.length - 1, index + offset));

    return keys[clamp];
  }

  // See: https://en.wikipedia.org/wiki/ASCII#Character_set
  protected hexValidCharacters(hex: string): string {
    // Space -> tilde (ascii)
    if (hex >= "20" && hex <= "7e") {
      const highlightColour = this.store.hexViewHighlightColour();
      const theme = this.store.theme();

      return [
        COLOUR_SET[highlightColour][theme].text,
        COLOUR_SET[highlightColour][theme].hover,
        COLOUR_SET[highlightColour][theme].highlight,
      ].join(" ");
    }

    // Null bytes
    if (hex === "00") {
      const dimColour = this.store.hexViewDimColour();
      const lighter = this.hexDimOffsetChange(dimColour, 1);
      const darker = this.hexDimOffsetChange(dimColour, -1);

      return [
        DIM_COLOURS[dimColour].normal,
        DIM_COLOURS[dimColour].hover,
        DIM_COLOURS[dimColour].highlight,
        DIM_COLOURS[dimColour].highlightNotHovered,
      ].join(" ");
    }

    // Everything else
    return "text-current";
  }

  protected hexWhite(hex: string): string {
    if (hex === "00") {
      const dimColour = this.store.hexViewDimColour();

      return [
        DIM_COLOURS[dimColour].normal,
        DIM_COLOURS[dimColour].hover,
        DIM_COLOURS[dimColour].highlight,
        DIM_COLOURS[dimColour].highlightNotHovered,
      ].join(" ");
    }
    return "text-current";
  }

  protected hexMonochrome(): string {
    return "text-current";
  }

  protected getHexClass(hex: string): string {
    switch (this.store.hexViewTheme()) {
      case HexViewThemeEnum.HIGHLIGHT_ASCII:
        return this.hexValidCharacters(hex);
      case HexViewThemeEnum.MONOCHROME:
        return this.hexMonochrome();
      case HexViewThemeEnum.NO_THEME:
      default:
        return this.hexWhite(hex);
    }
  }
}

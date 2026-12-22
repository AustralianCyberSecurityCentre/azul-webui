import { inject, Injectable, signal, WritableSignal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { of, timer } from "rxjs";
import * as ops from "rxjs/operators";
import { components } from "@app/core/api/openapi";
import { ApiService } from "../core/api/api.service";
export type Banner = {
  id: string;
  severity: "info" | "warning" | "error";
  message: string;
  dismissable: boolean;
};

@Injectable({
  providedIn: "root",
})
export class BannerService {
  private apiService = inject(ApiService);

  public banners: WritableSignal<Banner[]> = signal([]);
  public isReadonly: WritableSignal<boolean> = signal(true);

  constructor() {
    // Keep checking even when healthy, and never overlap status requests.
    timer(0, 60_000)
      .pipe(
        ops.exhaustMap(() =>
          this.apiService
            .getSystemStatus()
            .pipe(ops.catchError(() => of(undefined))),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((status) => this.updateSystemStatus(status));
  }

  addBanner(newBanner: Banner) {
    this.banners.update((existingBanners) => {
      // Ensure any existing banners with the same Id so there is only one banner per id.
      existingBanners = existingBanners.filter((b) => b.id !== newBanner.id);
      return [...existingBanners, newBanner];
    });
  }

  removeBanner(bannerId: string) {
    this.banners.update((existingBanners) => {
      return [...existingBanners.filter((b) => b.id !== bannerId)];
    });
  }

  private updateSystemStatus(
    status: components["schemas"]["SystemStatusResponse"] | undefined,
  ) {
    // Do not interpret an unavailable or malformed response as writable.
    if (
      typeof status?.read_only !== "boolean" ||
      !Array.isArray(status.statuses)
    ) {
      this.isReadonly.set(true);
      // addBanner replaces existing banners with the same ID, preventing duplicates.
      this.addBanner({
        id: "status-unavailable",
        severity: "warning",
        message:
          "Unable to retrieve Azul system status. File uploads are disabled until status is available.",
        dismissable: false,
      });
      return;
    }

    this.removeBanner("status-unavailable");
    this.isReadonly.set(status.read_only);
    const paused = status.statuses.some(
      (event) => event?.type === "plugins_paused",
    );
    const disabled = status.statuses.some(
      (event) => event?.type === "plugins_disabled",
    );

    if (paused) {
      this.addBanner({
        id: "restore",
        severity: "warning",
        message:
          "Plugin processing is temporarily paused. Azul may be undergoing a restore or reprocessing operation. File uploads and modifications are disabled, and information may be incomplete.",
        dismissable: false,
      });
    } else {
      this.removeBanner("restore");
    }

    if (status.read_only && !paused) {
      this.addBanner({
        id: "readonly",
        severity: "warning",
        message:
          "Azul is in a read-only state. File uploads and modifications are disabled.",
        dismissable: false,
      });
    } else {
      this.removeBanner("readonly");
    }

    if (disabled && !paused) {
      this.addBanner({
        id: "plugins-disabled",
        severity: "warning",
        message:
          "Plugin processing is disabled. Analysis results may be incomplete.",
        dismissable: false,
      });
    } else {
      this.removeBanner("plugins-disabled");
    }
  }
}

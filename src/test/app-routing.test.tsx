import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches a page for /terms instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/terms");

    expect(matches.at(-1)?.routeId).toBe("/terms");
  });

  it("matches a page for /privacy instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/privacy");

    expect(matches.at(-1)?.routeId).toBe("/privacy");
  });

  it("matches a page for /seminar-terms instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/seminar-terms");

    expect(matches.at(-1)?.routeId).toBe("/seminar-terms");
  });

  it("matches the special orders page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/special-orders");

    expect(matches.at(-1)?.routeId).toBe("/special-orders");
  });

  it("matches the product management page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/ProductsPM/products");

    expect(matches.at(-1)?.routeId).toBe("/ProductsPM/products");
    expect(router.matchRoutes("/admin/products").at(-1)?.routeId).not.toBe("/admin/products");
  });

  it("matches the checkout page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/checkout");

    expect(matches.at(-1)?.routeId).toBe("/checkout");
  });

  it("matches the order confirmation page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/order-confirmation");

    expect(matches.at(-1)?.routeId).toBe("/order-confirmation");
  });

  it("matches the development-only mock payment page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/mock-payment");

    expect(matches.at(-1)?.routeId).toBe("/mock-payment");
  });

  it("matches the development-only simulated order journey page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/mock-order-journey");

    expect(matches.at(-1)?.routeId).toBe("/mock-order-journey");
  });
});

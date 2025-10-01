"use client"

import { useEffect, useCallback } from "react"

interface AnalyticsEvent {
  action: string
  category?: string
  label?: string
  value?: number
  [key: string]: any
}

export function useAnalytics() {
  const initializeAnalytics = useCallback(() => {
    // Initialize analytics tracking
    if (typeof window !== "undefined") {
      // Track page view
      trackEvent("page_view", {
        page: window.location.pathname,
        timestamp: new Date().toISOString(),
      })
    }
  }, [])

  const trackEvent = useCallback((eventName: string, properties: AnalyticsEvent) => {
    if (typeof window === "undefined") return

    // Check if analytics is enabled
    const consent = localStorage.getItem("cookie-consent")
    if (consent) {
      const preferences = JSON.parse(consent)
      if (!preferences.analytics) return
    }

    // Track the event
    const event = {
      name: eventName,
      properties: {
        ...properties,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href,
      },
    }

    // Send to analytics service
    console.log("Analytics Event:", event)
    
    // Send to your analytics API
    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(event),
    }).catch(console.error)
  }, [])

  const trackPageView = useCallback((page: string) => {
    trackEvent("page_view", {
      page,
      category: "navigation",
    })
  }, [trackEvent])

  const trackPortfolioView = useCallback((projectId: string, projectTitle: string) => {
    trackEvent("portfolio_view", {
      project_id: projectId,
      project_title: projectTitle,
      category: "portfolio",
    })
  }, [trackEvent])

  const trackPortfolioFavorite = useCallback((projectId: string, action: "add" | "remove") => {
    trackEvent("portfolio_favorite", {
      project_id: projectId,
      action,
      category: "portfolio",
    })
  }, [trackEvent])

  const trackContactForm = useCallback((formType: string, success: boolean) => {
    trackEvent("contact_form", {
      form_type: formType,
      success,
      category: "lead_generation",
    })
  }, [trackEvent])

  const trackServiceInterest = useCallback((serviceName: string, action: string) => {
    trackEvent("service_interest", {
      service_name: serviceName,
      action,
      category: "services",
    })
  }, [trackEvent])

  const trackBlogView = useCallback((postSlug: string, postTitle: string) => {
    trackEvent("blog_view", {
      post_slug: postSlug,
      post_title: postTitle,
      category: "blog",
    })
  }, [trackEvent])

  const trackVideoView = useCallback((videoId: string, videoTitle: string) => {
    trackEvent("video_view", {
      video_id: videoId,
      video_title: videoTitle,
      category: "video",
    })
  }, [trackEvent])

  const trackCTAClick = useCallback((ctaText: string, location: string) => {
    trackEvent("cta_click", {
      cta_text: ctaText,
      location,
      category: "conversion",
    })
  }, [trackEvent])

  return {
    initializeAnalytics,
    trackEvent,
    trackPageView,
    trackPortfolioView,
    trackPortfolioFavorite,
    trackContactForm,
    trackServiceInterest,
    trackBlogView,
    trackVideoView,
    trackCTAClick,
  }
}

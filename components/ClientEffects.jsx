"use client";
import { useEffect } from "react";

export default function ClientEffects() {
  useEffect(() => {
    loadAllLibrariesAndInitialize();

    async function loadAllLibrariesAndInitialize() {
      // Load jQuery first (required by Webflow)
      await loadScript(
        "https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=67fe49bf21b9f9d5b910d3c9"
      );

      // Load Webflow scripts
      await loadScript(
        "https://cdn.prod.website-files.com/67fe49bf21b9f9d5b910d3c9/js/cresta-staging.schunk.e0c428ff9737f919.js"
      );
      await loadScript(
        "https://cdn.prod.website-files.com/67fe49bf21b9f9d5b910d3c9/js/cresta-staging.schunk.4266778db1feb855.js"
      );
      await loadScript(
        "https://cdn.prod.website-files.com/67fe49bf21b9f9d5b910d3c9/js/cresta-staging.e6d33e95.6cb57b6775634c81.js"
      );

      // Load Webflow interactions
      await loadScript(
        "https://cdn.webflow.com/b8c41f6f8e3eff2ba5e22f5b16a14c5dd4e1db5c/js/webflow.js"
      );

      // Load Lottie Player
      await loadScript(
        "https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"
      );

      // Load Swiper
      await loadScript(
        "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"
      );

      // Wait a bit more for Swiper to be fully available
      let swiperRetries = 0;
      while (!window.Swiper && swiperRetries < 10) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        swiperRetries++;
      }

      // Load video player
      await loadScript(
        "https://cdn.jsdelivr.net/gh/helenmadeit/videoplayer/main.js"
      );

      // Wait for DOM to be ready
      await new Promise((resolve) => {
        if (document.readyState === "loading") {
          document.addEventListener("DOMContentLoaded", resolve);
        } else {
          resolve();
        }
      });

      // Initialize all components
      setTimeout(() => {
        initializeImages();
        initializeHeroTextRotation();
        initializeMobileMenu();
        initializeSwiper();
        initializeHeaderScroll();
        initializeScrollAnimations();
        initializeBackgroundColorChanges();
        initializeInteractiveCards();
        initializeBanner();
        initializeVideoPlayer();
        initializeMobileVideos();
        initializeFormHandling();
        initializeLottieAnimations();
        triggerWebflowInteractions();
      }, 100);
    }

    function loadScript(src) {
      return new Promise((resolve, reject) => {
        // Check if script already loaded
        if (window[getScriptKey(src)]) {
          resolve();
          return;
        }

        const script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.onload = () => {
          window[getScriptKey(src)] = true;
          resolve();
        };
        script.onerror = () => {
          console.warn(`Failed to load: ${src}`);
          window[getScriptKey(src)] = true;
          resolve();
        };
        document.head.appendChild(script);
      });
    }

    function getScriptKey(src) {
      return `_loaded_${src.split("/").pop().split(".")[0]}`;
    }

    function initializeImages() {
      // Fix image loading issues
      const images = document.querySelectorAll("img");
      images.forEach((img) => {
        // Handle data-src attributes (lazy loading)
        if (img.dataset.src && !img.src) {
          img.src = img.dataset.src;
          img.classList.add("loaded");
        }

        // Ensure external images load
        if (img.src && img.src.startsWith("http")) {
          img.crossOrigin = "anonymous";
          img.onload = () => {
            img.classList.add("loaded");
            img.style.opacity = "1";
          };
          img.onerror = () => {
            console.warn("Image failed to load:", img.src);
          };
        }

        // Remove loading="lazy" if causing issues
        if (img.loading === "lazy") {
          // Keep lazy loading but ensure it works
          img.loading = "lazy";
        }
      });

      // Use Intersection Observer for lazy images
      if ("IntersectionObserver" in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              if (img.dataset.src) {
                img.src = img.dataset.src;
                img.classList.add("loaded");
                observer.unobserve(img);
              }
            }
          });
        });

        images.forEach((img) => {
          if (img.dataset.src) {
            imageObserver.observe(img);
          }
        });
      }
    }

    function initializeSwiper() {
      try {
        if (!window.Swiper) {
          console.warn("Swiper not loaded yet, retrying...");
          // Retry after a short delay
          setTimeout(initializeSwiper, 200);
          return;
        }

        const swipers = document.querySelectorAll(".swiper");
        swipers.forEach((el) => {
          // Skip if already initialized
          if (el.swiper || el.classList.contains("swiper-initialized")) return;

          const navNextEl =
            el.querySelector(".swiper-arrows.is-right") ||
            el.querySelector(".swiper-button-next") ||
            el.parentElement?.querySelector(".swiper-button-next");
          const navPrevEl =
            el.querySelector(".swiper-arrows.is-left") ||
            el.querySelector(".swiper-button-prev") ||
            el.parentElement?.querySelector(".swiper-button-prev");

          // Default config
          const config = {
            slidesPerView: "auto",
            loop: true,
            centeredSlides: true,
            grabCursor: true,
            spaceBetween: 24,
            speed: 600,
            a11y: {
              enabled: true,
              slideRole: "listitem",
            },
          };

          // Only set initialSlide if there are enough slides
          const slides = el.querySelectorAll(".swiper-slide");
          if (slides.length > 6) {
            config.initialSlide = 3;
          }

          // Add navigation if buttons exist
          if (navNextEl && navPrevEl) {
            config.navigation = {
              nextEl: navNextEl,
              prevEl: navPrevEl,
            };
          }

          // Add pagination if it exists
          const paginationEl = el.querySelector(".swiper-pagination");
          if (paginationEl) {
            config.pagination = {
              el: paginationEl,
              clickable: true,
            };
          }

          // Check for autoHeight
          if (
            el.classList.contains("auto-height") ||
            el.hasAttribute("data-auto-height")
          ) {
            config.autoHeight = true;
          }

          // Enable scroll-based triggers
          config.on = {
            slideChange: function () {
              // Trigger any slide change animations
              const activeSlide = this.slides[this.activeIndex];
              if (activeSlide) {
                activeSlide.classList.add("swiper-slide-active");
              }
            },
            init: function () {
              // Mark as initialized
              el.classList.add("swiper-initialized");
            },
          };

          try {
            new window.Swiper(el, config);
          } catch (e) {
            console.warn("Swiper init error:", e);
          }
        });
      } catch (e) {
        console.warn("Swiper initialization failed:", e);
      }
    }

    function initializeHeaderScroll() {
      const header = document.querySelector(".header");
      if (!header) return;

      let ticking = false;
      const onScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const scrollY = window.scrollY;
            const hasScroll = scrollY > 0;

            // Add scroll class for basic scroll state with smooth transition
            if (hasScroll && !header.classList.contains("scroll")) {
              header.classList.add("scroll");
            } else if (!hasScroll && header.classList.contains("scroll")) {
              header.classList.remove("scroll");
            }

            // Add is-compact class at 50px scroll (desktop only) with smooth transition
            if (window.innerWidth > 991) {
              if (scrollY >= 50) {
                if (!header.classList.contains("is-compact")) {
                  header.classList.add("is-compact");
                }
              } else {
                if (header.classList.contains("is-compact")) {
                  header.classList.remove("is-compact");
                }
              }
            }
            ticking = false;
          });
          ticking = true;
        }
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    function initializeInteractiveCards() {
      const cards = document.querySelectorAll(".int_card");
      if (cards.length === 0) return;

      cards.forEach((card) => {
        card.addEventListener("click", function () {
          cards.forEach((el) => el.classList.remove("is-expanded"));
          card.classList.add("is-expanded");
        });
      });

      if (cards.length > 0) {
        cards[0].click();
      }
    }

    function initializeBanner() {
      const banner = document.querySelector(".nav__banner");
      const closeButton = document.getElementById("banner-close");
      const menuBtn = document.querySelector(".nav__menu-button");

      if (menuBtn && closeButton) {
        menuBtn.addEventListener("click", () => {
          closeButton.click();
        });
      }

      if (banner && closeButton) {
        const bannerState = banner.getAttribute("data-banner");
        if (bannerState === "hide") {
          banner.classList.remove("show");
          return;
        }

        const lastShown = localStorage.getItem("bannerLastShown");
        const now = new Date();
        let shouldShow = true;

        if (lastShown) {
          const lastShownDate = new Date(lastShown);
          const diffDays = Math.floor(
            (now - lastShownDate) / (1000 * 60 * 60 * 24)
          );
          if (diffDays <= 7) {
            shouldShow = false;
          }
        }

        const bannerClosed = localStorage.getItem("bannerClosed");
        if (bannerClosed === "true") {
          shouldShow = false;
        }

        if (shouldShow) {
          banner.classList.add("show");
        }

        closeButton.addEventListener("click", function () {
          banner.classList.remove("show");
          localStorage.setItem("bannerClosed", "true");
          localStorage.setItem("bannerLastShown", now.toISOString());
        });
      }
    }

    function initializeVideoPlayer() {
      try {
        if (window.VideoPlayer) {
          document.querySelectorAll("[data-video-wrapper]").forEach((el) => {
            try {
              new window.VideoPlayer(el, {
                autoplay: true,
                muted: true,
                loop: true,
                autoresume: true,
                aspectInitial: "1:1",
              });
            } catch (e) {
              console.warn("VideoPlayer error:", e);
            }
          });
        }
      } catch (e) {
        console.warn("VideoPlayer initialization failed:", e);
      }
    }

    function initializeMobileVideos() {
      function moveVideosForMobile() {
        if (window.innerWidth <= 991) {
          const videos = document.querySelectorAll("[pr-video]");
          videos.forEach((video) => {
            const value = video.getAttribute("pr-video");
            const matchingCard = document.querySelector(
              '[pr-card="' + value + '"]'
            );
            if (matchingCard && !matchingCard.contains(video)) {
              matchingCard.appendChild(video);
            }
          });
        }
      }

      let wasMobile = window.innerWidth <= 991;
      moveVideosForMobile();

      window.addEventListener(
        "resize",
        () => {
          const isMobile = window.innerWidth <= 991;
          if (wasMobile && !isMobile) {
            location.reload();
          }
          wasMobile = isMobile;
          moveVideosForMobile();
        },
        { passive: true }
      );
    }

    function initializeFormHandling() {
      const emailContactField = document.getElementById("email-contact");
      const submitBtn = document.getElementById("submit");

      if (emailContactField && submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = 0.5;
        submitBtn.style.cursor = "not-allowed";

        const form = document.getElementById("wf-form-wf-contact-mini-black");
        if (form) {
          form.addEventListener("submit", function (e) {
            e.preventDefault();
            if (!submitBtn.disabled && emailContactField.value.trim() !== "") {
              sessionStorage.setItem("email", emailContactField.value.trim());
              window.location.href = "/request-a-demo";
            }
            return false;
          });
        }
      }
    }

    function initializeHeroTextRotation() {
      // Hero text rotation - cycles through Transform, Automate, Analyze, Augment
      const heroHighlightList = document.querySelector(".hero-highlight-list");
      if (!heroHighlightList) return;

      const highlights = heroHighlightList.querySelectorAll(".hero-highlight");
      if (highlights.length === 0) return;

      let currentIndex = 0;
      const totalHighlights = highlights.length;

      // Set initial state - show first, hide others
      highlights.forEach((highlight, index) => {
        if (index === 0) {
          highlight.style.opacity = "1";
          highlight.style.transform = "translateY(0)";
        } else {
          highlight.style.opacity = "0";
          highlight.style.transform = "translateY(-20px)";
          highlight.style.position = "absolute";
          highlight.style.top = "0";
          highlight.style.left = "0";
        }
        highlight.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      });

      // Wrap the list to maintain layout
      const wrapper = heroHighlightList.parentElement;
      if (wrapper && !wrapper.classList.contains("hero-highlight-wr")) {
        wrapper.style.position = "relative";
        wrapper.style.minHeight = highlights[0].offsetHeight + "px";
      }

      // Rotate through highlights every 3 seconds
      setInterval(() => {
        const current = highlights[currentIndex];
        const nextIndex = (currentIndex + 1) % totalHighlights;
        const next = highlights[nextIndex];

        // Fade out current
        current.style.opacity = "0";
        current.style.transform = "translateY(20px)";

        // Fade in next
        setTimeout(() => {
          next.style.opacity = "1";
          next.style.transform = "translateY(0)";
          currentIndex = nextIndex;
        }, 100);
      }, 3000);
    }

    function initializeMobileMenu() {
      // Fix mobile hamburger menu
      const menuButton = document.querySelector(".nav__menu-button");
      const navMenu = document.querySelector(".nav__menu-list");

      if (!menuButton || !navMenu) return;

      // Ensure Webflow navigation is initialized
      if (window.Webflow && window.Webflow.require) {
        try {
          const nav = window.Webflow.require("nav");
          if (nav) {
            // Webflow nav should handle this, but ensure it's initialized
            const navElement = document.querySelector(".w-nav");
            if (
              navElement &&
              !navElement.classList.contains("w--nav-dropdown-open")
            ) {
              // Menu is closed
            }
          }
        } catch (e) {
          console.warn("Webflow nav init:", e);
        }
      }

      // Fallback: Manual toggle if Webflow doesn't work
      menuButton.addEventListener("click", function (e) {
        e.preventDefault();
        const nav = document.querySelector(".w-nav");
        if (nav) {
          nav.classList.toggle("w--nav-dropdown-open");
          document.body.classList.toggle("w-nav-open");
        }
        // Also toggle menu list directly
        if (navMenu) {
          navMenu.classList.toggle("w--open");
        }
      });
    }

    function initializeLottieAnimations() {
      try {
        const lottieElements = document.querySelectorAll(
          '[data-animation-type="lottie"]'
        );
        lottieElements.forEach((el) => {
          const src = el.getAttribute("data-src");
          if (src && window.lottie) {
            window.lottie.loadAnimation({
              container: el,
              renderer: "svg",
              loop: true,
              autoplay: true,
              path: src,
            });
          }
        });
      } catch (e) {
        console.warn("Lottie initialization failed:", e);
      }
    }

    function initializeScrollAnimations() {
      // Intersection Observer for fade-in animations
      const observerOptions = {
        threshold: [0, 0.1, 0.2, 0.3],
        rootMargin: "0px 0px -50px 0px",
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add("fade-in");
            el.style.opacity = "1";
            el.style.transform = "translate3d(0, 0, 0)";
            el.style.visibility = "visible";
            observer.unobserve(el);
          }
        });
      }, observerOptions);

      // Observe elements with Webflow animation attributes
      const webflowAnimated = document.querySelectorAll(
        "[data-w-id], [data-w-animation], [data-w-scroll]"
      );
      webflowAnimated.forEach((el) => {
        // Don't override if already has inline styles from Webflow
        if (!el.style.opacity || el.style.opacity === "0") {
          el.style.opacity = "0";
          el.style.transform = "translate3d(0, 20px, 0)";
          el.style.visibility = "hidden";
          el.style.transition =
            "opacity 0.8s ease, transform 0.8s ease, visibility 0.8s ease";
          observer.observe(el);
        }
      });

      // Observe text elements and headings for fade-in
      const textElements = document.querySelectorAll(
        "h1, h2, h3, h4, h5, h6, p, .text-center, .text-balance"
      );
      textElements.forEach((el, index) => {
        if (!webflowAnimated.includes(el) && !el.closest(".hero-title")) {
          el.style.opacity = "0";
          el.style.transform = "translate3d(0, 15px, 0)";
          el.style.transition = `opacity 0.8s ease ${
            index * 0.03
          }s, transform 0.8s ease ${index * 0.03}s`;
          observer.observe(el);
        }
      });

      // Observe sections with staggered animation
      const sections = document.querySelectorAll(
        "section:not(.is-hero):not([data-no-animate]), .section:not([data-no-animate])"
      );
      sections.forEach((section, index) => {
        if (!webflowAnimated.includes(section)) {
          const children = section.querySelectorAll(
            '[class*="card"], [class*="content"], [class*="title"]'
          );
          if (children.length > 0) {
            children.forEach((child, childIndex) => {
              if (!child.closest(".hero-title")) {
                child.style.opacity = "0";
                child.style.transform = "translate3d(0, 20px, 0)";
                child.style.transition = `opacity 0.8s ease ${
                  index * 0.1 + childIndex * 0.05
                }s, transform 0.8s ease ${index * 0.1 + childIndex * 0.05}s`;
                observer.observe(child);
              }
            });
          }
        }
      });
    }

    function initializeBackgroundColorChanges() {
      // Handle background color changes when scrolling into sections
      const sections = document.querySelectorAll(
        "section, .section, [data-bg-change]"
      );
      let ticking = false;

      const handleScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const scrollY = window.scrollY;
            const viewportHeight = window.innerHeight;

            sections.forEach((section) => {
              const rect = section.getBoundingClientRect();
              const sectionTop = rect.top;
              const sectionBottom = rect.bottom;

              // Check if section is entering viewport from top
              // Apply background change when section top is between -100px and 100px from viewport top
              if (sectionTop <= 100 && sectionTop >= -100) {
                // Section is entering viewport
                const scrollProgress = Math.max(
                  0,
                  Math.min(1, (100 - sectionTop) / 200)
                );

                if (scrollProgress >= 0.5) {
                  section.classList.add("bg-scrolled-100");
                  section.classList.remove("bg-scrolled-50");
                } else if (scrollProgress >= 0.25) {
                  section.classList.add("bg-scrolled-50");
                  section.classList.remove("bg-scrolled-100");
                } else {
                  section.classList.remove("bg-scrolled-50", "bg-scrolled-100");
                }
              } else if (sectionTop > 100) {
                // Section is below viewport - reset
                section.classList.remove("bg-scrolled-50", "bg-scrolled-100");
              } else if (sectionBottom < -100) {
                // Section is above viewport - keep scrolled state
                // Don't remove classes, let them persist
              }
            });

            // Global background changes based on scroll position
            const body = document.body;
            if (scrollY >= 100) {
              body.classList.add("scroll-100");
              body.classList.remove("scroll-50");
            } else if (scrollY >= 50) {
              body.classList.add("scroll-50");
              body.classList.remove("scroll-100");
            } else {
              body.classList.remove("scroll-50", "scroll-100");
            }

            ticking = false;
          });
          ticking = true;
        }
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll();
    }

    function triggerWebflowInteractions() {
      // Trigger Webflow interactions
      try {
        // Wait for Webflow to be ready
        if (window.Webflow) {
          if (typeof window.Webflow.push === "function") {
            window.Webflow.push(function () {
              // Initialize Webflow interactions
              if (typeof window.Webflow.require === "function") {
                try {
                  window.Webflow.require("ix2").init();
                } catch (e) {
                  console.warn("Webflow ix2 init failed:", e);
                }
              }

              // Handle product card links
              document
                .querySelectorAll('.products-card_link[href^="#"]')
                .forEach((link) => {
                  link.addEventListener("click", function (e) {
                    const href = this.getAttribute("href");
                    const target = document.querySelector(href);
                    if (target) {
                      e.preventDefault();
                      const offsetTop =
                        target.getBoundingClientRect().top + window.pageYOffset;
                      window.scrollTo({
                        top: offsetTop,
                        behavior: "smooth",
                      });
                      setTimeout(() => {
                        history.replaceState(
                          null,
                          "",
                          window.location.pathname + window.location.search
                        );
                      }, 10);
                    }
                  });
                });
            });
          }

          // Also try direct initialization
          if (window.Webflow.ready) {
            window.Webflow.ready();
          }
        }
      } catch (e) {
        console.warn("Webflow interactions failed:", e);
      }
    }

    return () => {
      // Cleanup if needed
    };
  }, []);

  return null;
}

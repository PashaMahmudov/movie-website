class WatchApp {
  constructor() {
    this.sidebarCollapsed = this.loadSidebarState()
    this.currentView = "home"

    this.init()
  }

  init() {
    this.setupSidebarToggle()
    this.setupNavigation()
    this.applySidebarState()

  
    if (window.feather) {
      window.feather.replace()
    }
  }

  setupMobileHandling() {
    const handleResize = () => {
      const isMobile = window.innerWidth <= 768
      const sidebar = document.getElementById("sidebar")

      if (isMobile && sidebar) {
     
        if (!this.sidebarCollapsed) {
          this.sidebarCollapsed = true
          this.applySidebarState()
        }
      }
    }

    window.addEventListener("resize", handleResize)
    handleResize() // Call once on init
  }

 
  setupSidebarToggle() {
    const toggleBtn = document.getElementById("sidebarToggle")
    const sidebar = document.getElementById("sidebar")
    const mainContent = document.getElementById("mainContent")
    const footer = document.getElementById("footer")

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        this.sidebarCollapsed = !this.sidebarCollapsed

        if (sidebar) sidebar.classList.toggle("collapsed", this.sidebarCollapsed)
        if (mainContent) mainContent.classList.toggle("sidebar-collapsed", this.sidebarCollapsed)
        if (footer) footer.classList.toggle("sidebar-collapsed", this.sidebarCollapsed)

        this.saveSidebarState()

        
        setTimeout(() => {
          if (window.feather) {
            window.feather.replace()
          }
        }, 300)
      })
    }

    document.addEventListener("click", (e) => {
      const isMobile = window.innerWidth <= 768
      if (isMobile && sidebar && !this.sidebarCollapsed) {
        if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
          this.sidebarCollapsed = true
          this.applySidebarState()
          this.saveSidebarState()
        }
      }
    })
  }

  applySidebarState() {
    const sidebar = document.getElementById("sidebar")
    const mainContent = document.getElementById("mainContent")
    const footer = document.getElementById("footer")

    if (this.sidebarCollapsed) {
      if (sidebar) sidebar.classList.add("collapsed")
      if (mainContent) mainContent.classList.add("sidebar-collapsed")
      if (footer) footer.classList.add("sidebar-collapsed")
    }
  }

  // Navigation
  setupNavigation() {
    document.querySelectorAll(".nav-item").forEach((item) => {
      const href = item.getAttribute("href")

      
      if (href && href !== "#" && !href.startsWith("http")) {
        item.addEventListener("click", (e) => {
          // Let the browser handle navigation to different HTML files
          // No preventDefault() so links work normally
        })
      }
    })
  }

  showFavorites() {
    this.currentView = "favorites"

    
    const navItems = document.querySelectorAll(".nav-item")
    navItems.forEach((item) => item.classList.remove("active"))

    const favoritesLink = document.querySelector('a[href*="favorites"]') || document.querySelector(".nav-item.active")
    if (favoritesLink) {
      favoritesLink.classList.add("active")
    }
  }

  showHome() {
    this.currentView = "home"

  
    const navItems = document.querySelectorAll(".nav-item")
    navItems.forEach((item) => item.classList.remove("active"))

    const homeLink = document.querySelector('a[href*="home"]')
    if (homeLink) {
      homeLink.classList.add("active")
    }
  }


  saveSidebarState() {
    localStorage.setItem("watchapp_sidebar_collapsed", JSON.stringify(this.sidebarCollapsed))
  }

  loadSidebarState() {
    try {
      const saved = localStorage.getItem("watchapp_sidebar_collapsed")
      return saved ? JSON.parse(saved) : false
    } catch (e) {
      console.error("Error loading sidebar state:", e)
      return false
    }
  }
}


document.addEventListener("DOMContentLoaded", () => {
  window.watchApp = new WatchApp()
})


if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    window.watchApp = new WatchApp()
  })
} else {
  window.watchApp = new WatchApp()
}


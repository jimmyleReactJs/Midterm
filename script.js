// Fetch and display publications from API
async function loadPublications() {
    const publicationsList = document.getElementById("publications-list")
  
    try {
  
      let response
      let data
  
      try {
        response = await fetch("https://upadhayay.github.io/db.json", {
          mode: "cors",
          headers: {
            Accept: "application/json",
          },
        })
  
        if (!response.ok) {
          throw new Error("Direct fetch failed")
        }
  
        data = await response.json()
      } catch (directError) {
        console.error(" Direct fetch failed:", directError)
      }
  
      // Clear loading message
      publicationsList.innerHTML = ""
  
      // Check if data has publications array
      const publications = data.books || data.publications || data.papers || data
  
  
      if (!Array.isArray(publications) || publications.length === 0) {
        publicationsList.innerHTML = '<div class="error">No publications found.</div>'
        return
      }
  
      // Display each publication
      publications.forEach((paper) => {
        const paperElement = document.createElement("div")
        paperElement.className = "publication-item"
  
        const year = paper.year || paper.Year || paper.date || "N/A"
        const title = paper.title || paper.Title || paper.name || "Untitled"
  
        paperElement.innerHTML = `
                  <span class="publication-year">${year}:</span>
                  <span class="publication-title">${title}</span>
              `
  
        publicationsList.appendChild(paperElement)
      })
  
      console.log(" Successfully loaded", publications.length, "publications")
    } catch (error) {
      console.error(" Error loading publications:", error)
    }
  }
  
  // Mobile menu toggle
  function setupMobileMenu() {
    const menuBtn = document.querySelector(".mobile-menu-btn")
    const nav = document.querySelector(".nav")
  
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => {
        nav.style.display = nav.style.display === "flex" ? "none" : "flex"
  
        if (nav.style.display === "flex") {
          nav.style.position = "absolute"
          nav.style.top = "100%"
          nav.style.left = "0"
          nav.style.right = "0"
          nav.style.background = "white"
          nav.style.flexDirection = "column"
          nav.style.padding = "20px"
          nav.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)"
        }
      })
    }
  }
  
  // Smooth scrolling for navigation links
  function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault()
        const target = document.querySelector(this.getAttribute("href"))
  
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
  
          // Close mobile menu if open
          const nav = document.querySelector(".nav")
          if (window.innerWidth <= 768 && nav.style.display === "flex") {
            nav.style.display = "none"
          }
        }
      })
    })
  }
  
  // Initialize everything when DOM is loaded
  document.addEventListener("DOMContentLoaded", () => {
    loadPublications()
    setupMobileMenu()
    setupSmoothScroll()
  })
  
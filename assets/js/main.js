document.addEventListener('DOMContentLoaded', () => {

  /*=============== SHOW MENU ===============*/
  const navMenu = document.getElementById('nav-menu')
  const navToggle = document.getElementById('nav-toggle')
  const navClose = document.getElementById('nav-close')

  /* Menu show */
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.add('show-menu')
    })
  }

  /* Menu hidden */
  if (navClose && navMenu) {
    navClose.addEventListener('click', () => {
      navMenu.classList.remove('show-menu')
    })
  }

  /*=============== REMOVE MENU MOBILE ON LINK CLICK ===============*/
  const navLinks = document.querySelectorAll('.nav-link')

  if (navMenu && navLinks.length) {
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
      })
    })
  }

  /*=============== SEARCH TOGGLE ===============*/
  const searchBtn = document.getElementById('nav-search')
  const searchForm = document.getElementById('search')

  if (searchBtn && searchForm) {
    searchBtn.addEventListener('click', () => {
      searchForm.classList.toggle('show-search')
    })

    /* Close search when clicking outside of it */
    document.addEventListener('click', (e) => {
      const clickedInsideSearch = searchForm.contains(e.target) || searchBtn.contains(e.target)
      if (!clickedInsideSearch) {
        searchForm.classList.remove('show-search')
      }
    })
  }

  /*=============== CHANGE HEADER BACKGROUND ON SCROLL ===============*/
  const header = document.getElementById('header')

  if (header) {
    const scrollHeader = () => {
      if (window.scrollY >= 50) {
        header.classList.add('bg-header')
      } else {
        header.classList.remove('bg-header')
      }
    }
    window.addEventListener('scroll', scrollHeader)
    scrollHeader() // run once on load in case the page opens already scrolled
  }

  /*=============== ACTIVE LINK FOR CURRENT PAGE ===============*/
  const currentPage = window.location.pathname.split('/').pop() || 'index.html'

  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href')

    if (linkPage === currentPage) {
      link.classList.add('active-link')
    } else {
      link.classList.remove('active-link')
    }
  })

})
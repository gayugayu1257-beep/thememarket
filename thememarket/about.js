(function(){
    const breakpoint = 992;
    const dropdowns = document.querySelectorAll('.dropdown-hover');

    function handleHoverOpen() {
      dropdowns.forEach(dd => {
        // remove any existing handlers first to avoid duplicates
        dd.onmouseenter = dd.onmouseleave = null;

        if (window.innerWidth >= breakpoint) {
          dd.onmouseenter = () => {
            const menu = dd.querySelector('.dropdown-menu');
            if (menu) {
              // use bootstrap Dropdown API to show
              const bsDropdown = bootstrap.Dropdown.getOrCreateInstance(dd.querySelector('.dropdown-toggle'));
              bsDropdown.show();
            }
          };
          dd.onmouseleave = () => {
            const bsDropdown = bootstrap.Dropdown.getOrCreateInstance(dd.querySelector('.dropdown-toggle'));
            bsDropdown.hide();
          };
        } else {
          // smaller screens: ensure dropdowns open on click (default)
          // remove inline handlers for safety
          dd.onmouseenter = dd.onmouseleave = null;
        }
      });
    }

    // run on load and window resize
    window.addEventListener('load', handleHoverOpen);
    window.addEventListener('resize', handleHoverOpen);
  })();

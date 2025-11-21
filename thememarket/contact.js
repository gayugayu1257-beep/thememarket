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

  const questions = document.querySelectorAll(".faq-question");

questions.forEach(q => {
    q.addEventListener("click", () => {
        q.classList.toggle("active");

        let answer = q.nextElementSibling;

        if (q.classList.contains("active")) {
            answer.style.maxHeight = answer.scrollHeight + "px";
        } else {
            answer.style.maxHeight = null;
        }
    });
});

const items = document.querySelectorAll('.faq-box');

items.forEach(box => {
    const btn = box.querySelector('.faq-question');

    btn.addEventListener('click', () => {
        box.classList.toggle('active');
    });
});

const openPopup = document.getElementById('openPopupLink');
const modalBox = document.getElementById('modalBox');
const overlay = document.getElementById('overlay');
const closeModal = document.getElementById('closeModal');

openPopup.addEventListener('click', (e) => {
    e.preventDefault();
    modalBox.classList.add('active');
    overlay.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    modalBox.classList.remove('active');
    overlay.style.display = 'none';
});

overlay.addEventListener('click', () => {
    modalBox.classList.remove('active');
    overlay.style.display = 'none';
});
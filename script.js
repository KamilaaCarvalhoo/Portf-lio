
      const reveals = document.querySelectorAll(".reveal");
      const handleScroll = () => {
        reveals.forEach((r) => {
          const top = r.getBoundingClientRect().top;
          if (top < window.innerHeight - 80) {
            r.classList.add("active");
          }
        });
      };
      window.addEventListener("scroll", handleScroll);
      window.addEventListener("load", handleScroll);
    
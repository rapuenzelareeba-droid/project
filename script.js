  /** Site title Animation*/
gsap.fromTo("#title", {
  scale: 5.2,
  y: -180
}, {
  scale: 1,
  y: 0,
  duration: 1,
  scrollTrigger: {
    trigger: "#title",
    end: "bottom top ",
    invalidateOnRefresh: true,
    scrub: 2,
    ease: "expoScale(0.5,7,none)",
  }
})

// Discover section timeline: move each slide down as page scrolls

// const discover_tl = gsap.timeline({
//   scrollTrigger :{
//     trigger :"slide",
//     scrub :2,
//     ease : ease
//   }
// })

// /** Discover Section Animation */
const discover_tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".slide",
    // markers: true,
    start: "top 20%",
    scrub: 2,
    ease: "ease"
  }
})

// animate each .slideX element

discover_tl.to(".slide1", {
  y: 220
});

discover_tl.to(".slide2", {
  y: 220
});

 discover_tl.to(".slide3", {
   y: 220
 });

 discover_tl.to(".slide4", {
  y: 220
});

/** Image Section animate  */

gsap.to("#img_section2", {
  clipPath: "circle(100% at 50% 50%)",
  scrollTrigger: {
    trigger: "#image-section > .container",
    start: "top top",
    end: "bottom bottom",
    scrub: 2,
    pin: true,
    onEnter: () => {
      document.body.classList.add("dark-theme");
    },
    onLeaveBack: () => {
      document.body.classList.remove("dark-theme")
    }
  }
})

/**  Furniture Animation Section*/
/**  Select All Grid items */
const gridWrapper = gsap.utils.toArray(".grid-items");
gridWrapper.forEach(Wrapper => {

  //Select all box elements within the current wrapper
  const boxes = Wrapper.querySelectorAll('.box'); 

  //create GSAP animation with box element
  boxes.forEach(box => {
    //create gsap animation
    gsap.from(box, {
      y: 500,
      duration: 0.5,
      scrollTrigger : {
        trigger: box,
        start: "top bottom",
        end: "bottom top",
        scrub: 4
      }
    })

  })
});

/**  Chang Text Of Furniture Section  */
const heading = document.querySelector(".furniture-title h2");
const sections = gsap.utils.toArray(".grid-wrapper");

let text_h2 = gsap.timeline({
  scrollTrigger: {
    trigger: "#furniture-section > .container",
    start: "top 50%",
    end: "top top",
    scrub: 2,
    ease: "ease",
    // markers :true,
    onEnter: () => {
      gsap.set(heading, { position: "fixed", bottom: 0, zIndex: -1000 })
    },
    onEnterBack: () => {
      gsap.set(heading, { position: "relative", bottom: "0" })
    }

  }
})


//Change Text on Scroll
sections.forEach((section, i) => {
  //create gsap animation
  ScrollTrigger.create({
    trigger: section,
    start: "bottom-=20% bottom",
    end: "bottom top",
    onEnter: () => {
      updateHeading(i)
      //add dark -theme class to body when index is 0
      if (i === 0) {
        document.body.classList.remove("dark-theme")
      }
    },
    onEnterBack: () => {
      updateHeading(i)
      if (i === 0) {
        document.body.classList.add("dark-theme")
      }
    }

  })
})

//Update the heading text on the index
function updateHeading(index) {
  const headingTexts = ["Furniture", "Decor", "Office", "Tech"];
  heading.textContent = headingTexts[index]
}

//Initially sat the heading yext to the first item

updateHeading(0)                 
gsap.registerPlugin(ScrollTrigger);
const dots = gsap.utils.toArray(".tarihce-timeline-card-point"),
    pulseTweens = new Map;
ScrollTrigger.create({
    onUpdate() {
        let e = window.visualViewport && 1 !== window.visualViewport.scale ? window.innerHeight : window.innerWidth < 768 ? .8 * window.innerHeight : window.innerHeight / 2;
        dots.forEach((t, i) => {
            let s = t.getBoundingClientRect();
            s.top < e && (activeIndex = i)
        }), dots.forEach((e, t) => {
            if (t === activeIndex) {
                if (!pulseTweens.has(e)) {
                    gsap.killTweensOf(e);
                    let i = gsap.to(e, {
                        scale: 1.7,
                        filter: "drop-shadow(0px 0px 20px #c69a51)",
                        duration: .8,
                        repeat: -1,
                        yoyo: !0,
                        ease: "power1.inOut"
                    });
                    pulseTweens.set(e, i)
                }
            } else pulseTweens.has(e) && (pulseTweens.get(e).kill(), pulseTweens.delete(e)), gsap.to(e, {
                scale: 1,
                filter: "none",
                duration: .2,
                overwrite: !0
            })
        })
    }
});
! function (t) {
    window.onload = function () {
        var e;
        let i = t(".tarihce-js-timeline"),
            s = t(".tarihce-js-timeline-line"),
            o = t(".tarihce-js-timeline-line-progress"),
            a = t(".tarihce-js-timeline-card-point-box"),
            n = t(".tarihce-js-timeline-item"),
            r = t(window).outerHeight(),
            l = !1,
            h = t(".tarihce-timeline-future-line"),
            c = t(".tarihce-timeline-future-line-progress");

        function f() {
            let e = t(window).scrollTop();
            s.css({
                top: n.first().find(a).offset().top - n.first().offset().top,
                bottom: i.offset().top + i.outerHeight() - n.last().find(a).offset().top
            });
            let f = n.last().find(a).offset().top,
                $ = o.offset().top,
                p = e - $ + r / 2;
            if (f <= e + r / 2 && (p = f - $), o.css({
                    height: p + "px"
                }), window.visualViewport && Math.abs(window.visualViewport.scale - 1) > .05) {
                l = !1;
                return
            }
            n.each(function () {
                let i;
                if (t(this).find(a).offset().top < e + .5 * r) t(this).hasClass("tarihce-js-active") || t(this).removeClass("tarihce-js-exit").addClass("tarihce-js-active");
                else if (t(this).hasClass("tarihce-js-active")) {
                    t(this).removeClass("tarihce-js-active").addClass("tarihce-js-exit");
                    let s = t(this);
                    setTimeout(function () {
                        s.removeClass("tarihce-js-exit")
                    }, 800)
                }
            });
            let u = n.last().find(a).offset().top;
            if (u < e + .7 * r) {
                let m = Math.min(100, (e - (u - r / 2)) / (1.5 * h.height()) * 100);
                c.css({
                    height: m + "%"
                })
            } else c.css({
                height: "0%"
            });
            l = !1
        }
        t(window).on("scroll resize", function () {
            r = t(window).outerHeight(), l || (requestAnimationFrame(f), l = !0)
        });
        let $ = t(".replacement-image")[0],
            p, u;
        (p = (e = t(".tarihce-timeline")).find("img"), u = 0, new Promise(e => {
            if (0 === p.length) {
                e();
                return
            }
            p.each(function () {
                this.complete && 0 !== this.naturalHeight ? ++u === p.length && e() : (t(this).on("load", function () {
                    ++u === p.length && e()
                }), t(this).on("error", function () {
                    ++u === p.length && e()
                }))
            })
        })).then(() => {
            gsap.set($, {
                clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
                opacity: 0
            }), ScrollTrigger.create({
                trigger: ".acm-tarihce-yazi",
                start: "top 80%",
                end: "bottom 60%",
                scrub: .5,
                animation: gsap.to($, {
                    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                    opacity: 1,
                    duration: 1,
                    ease: "none"
                })
            }), ScrollTrigger.refresh(), f()
        })
    }
}(jQuery);
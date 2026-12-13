const debounce = (e, t) => {
    let r;
    return (...a) => {
        clearTimeout(r), r = setTimeout(() => e.apply(this, a), t)
    }
};

function activateColumn(e) {
    e && (document.querySelectorAll(".custom-column-item.active").forEach(e => e.classList.remove("active")), e.classList.add("active"))
}

function arrowNavigate(e) {
    let t = document.querySelectorAll(".custom-column-item"),
        r = -1;
    t.forEach((e, t) => {
        e.classList.contains("active") && (r = t)
    });
    let a; - 1 === r ? a = 0 : "left" === e ? (a = r - 1) < 0 && (a = t.length - 1) : (a = r + 1) >= t.length && (a = 0);
    let l = t[a];
    activateColumn(l);
    let c = l.querySelector(".custom-column-header-wrap a");
    if (c) {
        let i = c.querySelector(".title-arrow");
        i && (i.classList.add("animate-arrow"), setTimeout(() => i.classList.remove("animate-arrow"), 1e3))
    }
}

function desktopHoverHandler(e) {
    let t = e.target.closest(".custom-column-item");
    t && ("pointerleave" === e.type && e.relatedTarget && t.contains(e.relatedTarget) || ("pointerenter" === e.type ? requestAnimationFrame(() => {
        t.classList.add("hovered"), t.style.width = "30%", document.querySelectorAll(".custom-column-item").forEach(e => {
            e !== t && (e.style.width = "17.5%")
        })
    }) : "pointerleave" === e.type && requestAnimationFrame(() => {
        t.classList.remove("hovered"), document.querySelectorAll(".custom-column-item").forEach(e => e.style.width = "20%")
    })))
}

function desktopClickHandler(e) {
    let t = e.target.closest(".custom-column-item");
    if (!t || e.target.closest("a")) return;
    let r = t.querySelector("a");
    r && r.getAttribute("href") && (window.location.href = r.getAttribute("href"))
}

function mobileAccordionHandler(e) {
    let t = e.target.closest(".custom-column-item");
    t && (e.target.closest("a") || (document.querySelectorAll(".custom-column-item.active").forEach(e => e.classList.remove("active")), t.classList.add("active")))
}

function mobileArrowHandler(e) {
    let t = e.target.closest(".custom-column-header-wrap a");
    if (!t) return;
    let r = t.querySelector(".title-arrow");
    r && (r.classList.add("animate-arrow"), setTimeout(() => r.classList.remove("animate-arrow"), 1e3))
}

function mobileNavArrowHandler(e) {
    e.currentTarget.classList.add("animate-arrow"), setTimeout(() => e.currentTarget.classList.remove("animate-arrow"), 1e3);
    let t = e.currentTarget.classList.contains("left-arrow"),
        r = document.querySelectorAll(".custom-column-item"),
        a = -1;
    if (r.forEach((e, t) => {
            e.classList.contains("active") && (a = t)
        }), -1 === a) return;
    let l;
    t ? (l = a - 1) < 0 && (l = r.length - 1) : (l = a + 1) >= r.length && (l = 0), r[a].classList.remove("active"), r[l].classList.add("active");
    let c = new MouseEvent("click", {
        bubbles: !0,
        cancelable: !0,
        view: window,
        detail: 1,
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0
    });
    r[l].dispatchEvent(c);
    let i = r[l].querySelector("h2");
    i && (i.style.display = "none", i.offsetWidth, i.style.display = ""), r[l].classList.add("hovered"), setTimeout(() => r[l].classList.remove("hovered"), 500)
}

function bindResponsive() {
    let e = document.querySelector(".custom-fancy-columns"),
        t = window.innerWidth,
        r = e.cloneNode(!0);
    if (e.parentNode.replaceChild(r, e), t <= 768) {
        if (r.classList.add("accordion-active"), !r.querySelector(".custom-column-item.active")) {
            let a = r.querySelector(".custom-column-item");
            a && a.classList.add("active")
        }
        r.addEventListener("click", mobileAccordionHandler, {
            passive: !0
        }), r.addEventListener("click", mobileArrowHandler, {
            passive: !0
        })
    } else r.classList.remove("accordion-active"), r.addEventListener("pointerenter", desktopHoverHandler, {
        capture: !0,
        passive: !0
    }), r.addEventListener("pointerleave", desktopHoverHandler, {
        capture: !0,
        passive: !0
    }), r.addEventListener("click", desktopClickHandler, {
        passive: !0
    })
}
window.addEventListener("DOMContentLoaded", () => {
    if (bindResponsive(), window.innerWidth <= 768) {
        let e = document.querySelector(".left-arrow"),
            t = document.querySelector(".right-arrow");
        e && e.addEventListener("click", function (e) {
            e.preventDefault(), arrowNavigate("left")
        }, {
            passive: !1
        }), t && t.addEventListener("click", function (e) {
            e.preventDefault(), arrowNavigate("right")
        }, {
            passive: !1
        })
    }
}), window.addEventListener("resize", debounce(bindResponsive, 200), {
    passive: !0
});
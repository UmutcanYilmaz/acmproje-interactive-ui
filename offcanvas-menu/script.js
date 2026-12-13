! function (a) {
    "use strict";

    function e() {
        a(".acm-nav__list > .acm-nav__item > .acm-nav__link").off("click.dropDown click.desktop"), 768 > a(window).width() ? a(".acm-nav__list > .acm-nav__item > .acm-nav__link").off("click.dropDown").on("click.dropDown", function (e) {
            a(this).parent().children(".acm-nav__submenu").length > 0 && e.preventDefault();
            var n = a(this),
                t = n.next(".acm-nav__submenu");
            if (n.hasClass("active")) n.removeClass("active"), t.slideUp(function () {
                a(this).css({
                    top: "",
                    "max-height": ""
                })
            });
            else {
                a(".acm-nav__link.active").each(function () {
                    a(this).removeClass("active"), a(this).next(".acm-nav__submenu").slideUp(function () {
                        a(this).css({
                            top: "",
                            "max-height": ""
                        })
                    })
                }), n.addClass("active");
                var i = a(".acm-dark-nav-container").height(),
                    s = n.position().top,
                    c = n.outerHeight(),
                    l = i - (s + c),
                    o = s;
                t.css("display", "block");
                var h = t.outerHeight();
                t.css("display", "none"), h <= l ? t.css({
                    top: c,
                    "max-height": h
                }) : h <= o ? t.css({
                    top: -h,
                    "max-height": h
                }) : t.css({
                    top: l >= o ? c : -o,
                    "max-height": l >= o ? l : o
                }), t.slideDown()
            }
        }) : a(".acm-nav__list > .acm-nav__item > .acm-nav__link").off("click.desktop").on("click.desktop", function (e) {
            a(this).parent().children(".acm-nav__submenu").length > 0 && e.preventDefault(), a(this).hasClass("active") ? (a(this).find("i").removeClass("fa-angle-down").addClass("fa-angle-right"), a(this).removeClass("active"), a(this).next(".acm-nav__submenu").slideUp()) : (a(".acm-nav__list > .acm-nav__item > .acm-nav__link").each(function () {
                a(this).find("i").removeClass("fa-angle-down").addClass("fa-angle-right"), a(this).removeClass("active"), a(this).next(".acm-nav__submenu").hide()
            }), a(this).find("i").removeClass("fa-angle-right").addClass("fa-angle-down"), a(this).addClass("active"), a(this).next(".acm-nav__submenu").slideDown())
        })
    }
    a(".acm-nav__list .acm-nav__item").each(function () {
        var e = a(this);
        0 === e.children(".acm-nav__link").find(".acm-dark-toggle").length && e.children(".acm-nav__submenu").length > 0 && e.children(".acm-nav__link").append('<span class="acm-dark-toggle has-sub"><i class="fa fa-angle-right"></i></span>')
    }), a(document).ready(function () {
        e(), a(window).resize(e)
    }), document.addEventListener("DOMContentLoaded", function () {
        function a() {
            window.matchMedia("(max-width: 767px)").matches ? document.querySelectorAll(".close-line").forEach(a => {
                a.style.setProperty("background-color", "#000", "important")
            }) : document.querySelectorAll(".close-line").forEach(a => {
                a.style.removeProperty("background-color")
            })
        }
        a(), window.addEventListener("resize", a)
    })
}(jQuery);
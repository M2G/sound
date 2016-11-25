function start() {
    // getScrollPosition();
    // init();
    // scroll();
    // password();
}


// function password() {
//     var password = document.getElementById("mdp"),
//         confirm_password = document.getElementById("confirm");
//     log(password);
//     log(confirm_password);

//     function validatePassword() {
//         if (password.value != confirm_password.value) {
//             log("Passwords Don't Match");
//             confirm_password.setCustomValidity("Passwords Don't Match");
//             password.classList.add('not-match');
//             password.classList.remove('match');
//             confirm_password.classList.add('not-match');
//             confirm_password.classList.remove('match');
//         } else {
//             log("Match");
//             confirm_password.setCustomValidity('');
//             confirm_password.classList.remove('not-match');
//             confirm_password.classList.add('match');
//             password.classList.add('match');
//             password.classList.remove('not-match');
//         }
//     }

//     if (password) {
//         password.onchange = validatePassword;
//     }

//     if (confirm_password) {
//         confirm_password.onkeyup = validatePassword;
//     }

// };

// function init() {
//     // SIDEBAR NAV

//     function stopDefAction(evt) {
//         evt.preventDefault();
//     }

//     var nav = document.getElementById("icon");
//     var bg = document.querySelector("#sidebar");
//     var background = document.querySelector("#background");

//     nav.click = false;
//     bg.click = false;
//     background.click = false;
//     // START CODE
//     var menu = document.querySelector(".show-sidebar");
//     var menu2 = document.querySelector(".sidebar-primary");

//     document.querySelector(".show-sidebar").addEventListener("click", function stopDefAction(evt) {

//         menu.classList.toggle('close-icon');
//         menu2.classList.toggle('sidebar-on');


//         if (nav.click === false) {
//             evt.preventDefault();
//             nav.className += "close-icon";
//             nav.className += "sidebar-on";
//             background.className += "modal-backdrop in";
//             background.style.cssText = "opacity: .5";
//             background.style.cssText = "position: absolute";
//             // background.style.cssText = "min-height: 2000px;";
//             nav.click = true;
//             bg.click = true;
//             background.click = true;

//         } else {
//             nav.classList.remove("close-icon");
//             bg.classList.remove("sidebar-on");
//             //  background.classList.remove('in');
//             background.style.cssText = "position: relative";
//             background.style.cssText = "opacity: .0";
//             nav.click = false;
//             bg.click = false;
//             background.click = false;
//         }
//     });
// }
// // ACTION SCROLL NAV
// function getScrollPosition() {
//     window.addEventListener('scroll', function() {
//         //console.log('scrolling');

//         var scrollObject = {};
//         window.onscroll = getScrollPosition;
//         var nav = document.getElementById('list');
//         var scrollup = document.getElementById('scrollUp');
//         //console.log(scrollup);

//         scrollObject = {
//                 x: window.pageXOffset,
//                 y: window.pageYOffset
//             }
//             // If you want to check distance
//         if (scrollObject.y > 1) {
//             //    console.log(scrollObject);
//             // add class
//             nav.classList.add('small');

//         } else {
//             // remove class
//             nav.classList.remove('small');

//         }
//     });
// };

// function scroll(event) {
//     // SCROLL TO TOP CUSTOM
//     var aLiens = document.querySelectorAll("a[href*='#']");
//     var i = 0;
//     var len = aLiens.length;

//     //log(aLiens);
//     for (i, len; i < len; i++) {
//         aLiens[i].onclick = function() {
//             if (location.pathname.replace(/^\//, "") == this.pathname.replace(/^\//, "") && location.hostname == this.hostname) {
//                 var target = this.getAttribute("href").slice(1);
//                 if (target.length) {
//                     scrollTo(document.getElementById(target).offsetTop, 750);
//                     return false;
//                 }
//             }
//         }
//     }
// };

function scrollTo(element, duration) {
    var e = document.documentElement;
    if (e.scrollTop === 0) {
        var t = e.scrollTop;
        ++e.scrollTop;
        e = t + 1 === e.scrollTop-- ? e : document.body;
    }
    scrollToC(e, e.scrollTop, element, duration);
}

function scrollToC(element, from, to, duration) {
    if (duration < 0) return;
    if (typeof from === "object") from = from.offsetTop;
    if (typeof to === "object") to = to.offsetTop;
    scrollToX(element, from, to, 0, 1 / duration, 10, easeInOutQuint);
}

function scrollToX(element, x1, x2, t, v, step, operation) {
    if (t < 0 || t > 1 || v <= 0) return;
    element.scrollTop = x1 - (x1 - x2) * operation(t);
    t += v * step;
    setTimeout(function() {
        scrollToX(element, x1, x2, t, v, step, operation);
    }, step);
}
/*
 * Easing Functions - inspired from http://gizma.com/easing/
   https://gist.github.com/gre/1650294
 * only considering the t value for the range [0, 1] => [0, 1]
 */
// default
function easeOutCuaic(t) {
    t--;
    return t * t * t + 1;
};
// no easing, no acceleration
function linear(t) {
    return t
};
// accelerating from zero velocity
function easeInQuad(t) {
    return t * t
};
// decelerating to zero velocity
function easeOutQuad(t) {
    return t * (2 - t)
};
// acceleration until halfway, then deceleration
function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
};
// accelerating from zero velocity
function easeInCubic(t) {
    return t * t * t
};
// decelerating to zero velocity
function easeOutCubic(t) {
    return (--t) * t * t + 1
};
// acceleration until halfway, then deceleration
function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1
};
// accelerating from zero velocity
function easeInQuart(t) {
    return t * t * t * t
};
// decelerating to zero velocity
function easeOutQuart(t) {
    return 1 - (--t) * t * t * t
};
// acceleration until halfway, then deceleration
function easeInOutQuart(t) {
    return t < 0.5 ? 8 * t * t * t * t : 1 - 8 * (--t) * t * t * t
};
// accelerating from zero velocity
function easeInQuint(t) {
    return t * t * t * t * t
};
// decelerating to zero velocity
function easeOutQuint(t) {
    return 1 + (--t) * t * t * t * t
};
// acceleration until halfway, then deceleration
function easeInOutQuint(t) {
    return t < 0.5 ? 16 * t * t * t * t * t : 1 + 16 * (--t) * t * t * t * t
};

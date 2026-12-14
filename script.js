
// رقم واتساب الأعمال بالرمز الدولي

const whatsappNumber = "967780725884";


// القائمة الخاصة بالهاتف

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {

    const isOpen = navbar.classList.toggle("open");

    menuBtn.textContent = isOpen ? "✕" : "☰";

    menuBtn.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// إغلاق القائمة عند اختيار أحد الأقسام

document.querySelectorAll("#navbar a").forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("open");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// إغلاق القائمة باستخدام Escape

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        navbar.classList.remove("open");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    }

});


// اختيار الخدمة تلقائياً

const serviceButtons = document.querySelectorAll(".service-btn");

const serviceSelect = document.getElementById("service");

serviceButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedService = button.dataset.service;

        serviceSelect.value = selectedService;

        document.getElementById("contact").scrollIntoView({

            behavior: "smooth"

        });

    });

});


// إرسال الطلب عبر واتساب

const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!orderForm.reportValidity()) {

        return;

    }

    const name = document.getElementById("name").value.trim();

    const country = document.getElementById("country").value.trim();

    const service = document.getElementById("service").value;

    const budget = document.getElementById("budget").value.trim();

    const details = document.getElementById("details").value.trim();

    if (!name || !country || !service || !details) {

        alert("يرجى تعبئة جميع الحقول المطلوبة.");

        return;

    }

    const message = `مرحباً NJU Digital 👋

أرغب في طلب خدمة رقمية.

👤 الاسم: ${name}

🌍 الدولة: ${country}

💻 الخدمة المطلوبة: ${service}

💰 الميزانية: ${budget || "لم تحدد"}

📝 تفاصيل المشروع:
${details}

شكراً لكم.`;

    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    window.location.href = whatsappURL;

});


// تأثير ظهور العناصر أثناء التمرير

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    document.documentElement.classList.add("js-ready");

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.08
        }

    );

    revealElements.forEach(function (element) {

        observer.observe(element);

    });

}


// شريط تقدم التمرير

const progress = document.getElementById("progress");

const backTop = document.getElementById("backTop");

function updateScroll() {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percentage = documentHeight > 0
        ? (scrollTop / documentHeight) * 100
        : 0;

    progress.style.width =
        Math.min(100, percentage) + "%";

    backTop.classList.toggle(

        "show",

        scrollTop > 500

    );

}

window.addEventListener("scroll", updateScroll, {

    passive: true

});

updateScroll();


// العودة إلى أعلى الصفحة

backTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// تحديد القسم النشط في القائمة

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll("#navbar a");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    navLinks.forEach(function (link) {

                        link.classList.toggle(

                            "active",

                            link.getAttribute("href") ===
                            "#" + entry.target.id

                        );

                    });

                }

            });

        },

        {
            rootMargin: "-20% 0px -50% 0px"
        }

    );

    sections.forEach(function (section) {

        sectionObserver.observe(section);

    });

}


// تحديث سنة حقوق النشر تلقائياً

document.getElementById("year").textContent =
    new Date().getFullYear();


// الخلفية التقنية المتحركة

const canvas = document.getElementById("particles");

const ctx = canvas.getContext("2d");

const reducedMotion = window.matchMedia(

    "(prefers-reduced-motion: reduce)"

);

if (ctx && !reducedMotion.matches) {

    let particles = [];

    let width = 0;

    let height = 0;

    let animationId = null;


    function resizeCanvas() {

        const ratio = Math.min(

            window.devicePixelRatio || 1,

            2

        );

        width = canvas.clientWidth;

        height = canvas.clientHeight;

        canvas.width = width * ratio;

        canvas.height = height * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        particles = [];

        const count = width < 768 ? 35 : 75;

        for (let i = 0; i < count; i++) {

            particles.push({

                x: Math.random() * width,

                y: Math.random() * height,

                size: Math.random() * 1.8 + 0.5,

                vx: (Math.random() - 0.5) * 0.45,

                vy: (Math.random() - 0.5) * 0.45

            });

        }

    }


    function animateParticles() {

        ctx.clearRect(0, 0, width, height);

        particles.forEach(function (particle) {

            particle.x += particle.vx;

            particle.y += particle.vy;

            if (particle.x < 0) {

                particle.x = width;

            }

            if (particle.x > width) {

                particle.x = 0;

            }

            if (particle.y < 0) {

                particle.y = height;

            }

            if (particle.y > height) {

                particle.y = 0;

            }

            ctx.beginPath();

            ctx.arc(

                particle.x,

                particle.y,

                particle.size,

                0,

                Math.PI * 2

            );

            ctx.fillStyle = "rgba(0, 217, 255, 0.7)";

            ctx.fill();

        });


        for (let i = 0; i < particles.length; i++) {

            for (let j = i + 1; j < particles.length; j++) {

                const dx = particles[i].x - particles[j].x;

                const dy = particles[i].y - particles[j].y;

                const distance = Math.sqrt(

                    dx * dx + dy * dy

                );

                if (distance < 120) {

                    ctx.beginPath();

                    ctx.moveTo(

                        particles[i].x,

                        particles[i].y

                    );

                    ctx.lineTo(

                        particles[j].x,

                        particles[j].y

                    );

                    ctx.strokeStyle =
                        "rgba(0, 217, 255," +
                        (0.15 * (1 - distance / 120)) +
                        ")";

                    ctx.lineWidth = 0.7;

                    ctx.stroke();

                }

            }

        }

        animationId = requestAnimationFrame(animateParticles);

    }


    window.addEventListener("resize", resizeCanvas);

    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {

            cancelAnimationFrame(animationId);

            animationId = null;

        } else if (animationId === null) {

            animateParticles();

        }

    });

    resizeCanvas();

    animateParticles();

}

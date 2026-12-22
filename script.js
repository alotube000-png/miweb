
document.addEventListener("DOMContentLoaded", function () {
  const trackingPage = document.getElementById("trackingPage");
  const paymentPage = document.getElementById("paymentPage");

  const trackingForm = document.getElementById("trackingForm");
  const trackingCode = document.getElementById("trackingCode");
  const searchMessage = document.getElementById("searchMessage");

  const payButton = document.getElementById("payButton");
  const backButton = document.getElementById("backButton");

  // Búsqueda de seguimiento ficticia
  trackingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!trackingCode.value.trim()) {
      trackingCode.focus();
      return;
    }

    searchMessage.textContent =
      "Estás consultando los detalles de tu envío.";

    searchMessage.hidden = false;
  });

  // Mostrar la pantalla de demostración
  payButton.addEventListener("click", function () {
    trackingPage.hidden = true;
    paymentPage.hidden = false;
    window.scrollTo(0, 0);
  });

  // Volver al seguimiento
  backButton.addEventListener("click", function () {
    paymentPage.hidden = true;
    trackingPage.hidden = false;
    window.scrollTo(0, 0);
  });

  // Recoger los cuatro campos de texto ficticios
  const demoCardForm = document.getElementById("demoCardForm");

  demoCardForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const datos = {
      letraA: document.getElementById("letraA").value.trim(),
      letraB: document.getElementById("letraB").value.trim(),
      letraC: document.getElementById("letraC").value.trim(),
      letraD: document.getElementById("letraD").value.trim()
    };

    try {
      const respuesta = await fetch("/api/pruebas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.error || "No se pudo guardar.");
      }

      alert("Demostración guardada correctamente.");
      demoCardForm.reset();

    } catch (error) {
      alert("Error: " + error.message);
    }
  });
});
const closeAnnouncementBtn = document.getElementById("closeAnnouncement");
const announcementBanner = document.getElementById("announcementBanner");

if (closeAnnouncementBtn && announcementBanner) {
  closeAnnouncementBtn.addEventListener("click", () => {
    announcementBanner.hidden = true;
  });
}
function abrirLogin(e) {
  if (e) e.preventDefault();
  const loginSec = document.getElementById("loginPage");
  const trackingSec = document.getElementById("trackingPage");
  const paymentSec = document.getElementById("paymentPage");
  const bannerSec = document.getElementById("announcementBanner");

  if (trackingSec) trackingSec.hidden = true;
  if (paymentSec) paymentSec.hidden = true;
  if (bannerSec) bannerSec.hidden = true;

  if (loginSec) {
    loginSec.hidden = false;
    loginSec.style.display = "block";
  }
  window.scrollTo(0, 0);
}

function cerrarLogin() {
  const loginSec = document.getElementById("loginPage");
  const trackingSec = document.getElementById("trackingPage");
  const bannerSec = document.getElementById("announcementBanner");

  if (loginSec) {
    loginSec.hidden = true;
    loginSec.style.display = "";
  }
  if (trackingSec) trackingSec.hidden = false;
  if (bannerSec) bannerSec.hidden = false;
  window.scrollTo(0, 0);
}

function cambiarModoLogin(mode, btnEl) {
  document.querySelectorAll(".toggle-opt").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");

  const inputId = document.getElementById("loginIdentifier");
  if (inputId) {
    inputId.placeholder = mode === "phone" ? "Teléfono*" : "Email*";
    inputId.value = "";
  }
  actualizarBotonLogin();
}

function actualizarBotonLogin() {
  const inputId = document.getElementById("loginIdentifier");
  const inputPass = document.getElementById("loginPassword");
  const submitBtn = document.getElementById("loginSubmitBtn");
  if (!inputId || !inputPass || !submitBtn) return;

  const listo = inputId.value.trim() !== "" && inputPass.value.trim() !== "";
  submitBtn.disabled = !listo;
  submitBtn.classList.toggle("ready", listo);
}

function enviarLoginDemo(e) {
  e.preventDefault();
  alert("Demostración ficticia: no se realiza ningún inicio de sesión real.");
}
function abrirMenuLateral(e) {
  if (e) e.preventDefault();
  const drawer = document.getElementById("sideDrawerMenu");
  const backdrop = document.getElementById("drawerBackdrop");
  if (backdrop) {
    backdrop.hidden = false;
    backdrop.style.display = "block";
  }
  if (drawer) {
    drawer.hidden = false;
    drawer.style.display = "flex";
  }
}

function cerrarMenuLateral() {
  const drawer = document.getElementById("sideDrawerMenu");
  const backdrop = document.getElementById("drawerBackdrop");
  if (drawer) {
    drawer.hidden = true;
    drawer.style.display = "";
  }
  if (backdrop) {
    backdrop.hidden = true;
    backdrop.style.display = "";
  }
}




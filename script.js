const invitation = document.querySelector("#invitation");
const envelopeButton = document.querySelector("#envelope-button");
const invitationCard = document.querySelector("#invitation-card");
const replayButton = document.querySelector("#replay-button");
const deliveryStatus = document.querySelector("#delivery-status");
const responseFeedback = document.querySelector("#response-feedback");
let deliveryFrame = null;

function setInvitationOpen(isOpen) {
  invitation.classList.toggle("is-open", isOpen);
  envelopeButton.setAttribute("aria-expanded", String(isOpen));
  invitationCard.setAttribute("aria-hidden", String(!isOpen));
  invitationCard.inert = !isOpen;

  if (!isOpen) {
    responseFeedback.hidden = true;
    responseFeedback.innerHTML = "";
    responseFeedback.classList.remove("is-yes", "is-no");
  }

  deliveryStatus.textContent = isOpen
    ? "The invitation is open."
    : "The invitation is closed.";
}

function replayDelivery() {
  if (invitationCard.contains(document.activeElement)) {
    envelopeButton.focus();
  }

  if (deliveryFrame !== null) {
    cancelAnimationFrame(deliveryFrame);
  }

  setInvitationOpen(false);

  // Hide hint until delivery finishes
  invitation.classList.remove("is-delivered");
  invitation.classList.remove("is-delivering");

  deliveryStatus.textContent = "Delivering the invitation.";

  deliveryFrame = requestAnimationFrame(() => {
    deliveryFrame = null;
    invitation.classList.add("is-delivering");
  });
}

envelopeButton.addEventListener("animationend", (event) => {
  if (event.animationName === "envelope-pull-in") {
    invitation.classList.remove("is-delivering");
    invitation.classList.add("is-delivered");

    deliveryStatus.textContent = "The invitation has arrived.";
  }
});

envelopeButton.addEventListener("click", () => {
  const isOpen = !invitation.classList.contains("is-open");
  setInvitationOpen(isOpen);
});


const happyCatURL =
  "https://quiltingfabricpanels.com/cdn/shop/files/pattern_image_1_331a5a66-1e99-4b22-8d01-edf7384168fc.jpg?v=1776303309&width=990";

const sadCatURL =
  "https://papik.pro/grafic/uploads/posts/2023-04/thumbs/1682327898_papik-pro-p-realmyau-stikeri-vektor-45.jpg";

let interactionStep = 0;

replayButton.addEventListener("click", () => {
  // Reset the YES / NO interaction sequence
  interactionStep = 0;

  // Clear previous response
  responseFeedback.hidden = true;
  responseFeedback.innerHTML = "";
  responseFeedback.classList.remove("is-yes", "is-no");

  // Restart the delivery animation and close the invitation
  replayDelivery();
});

document.querySelectorAll("[data-response]").forEach((button) => {
  button.addEventListener("click", () => {
    const answer = button.dataset.response;

    // STEP 1: First click YES
    if (interactionStep === 0 && answer === "yes") {
      interactionStep = 1;

      responseFeedback.innerHTML = `
        <p>say no</p>
      `;
    }

    // STEP 2: Click NO
    else if (
      (interactionStep === 1 || interactionStep === 2) &&
      answer === "no"
    ) {
      interactionStep = 2;

      responseFeedback.innerHTML = `
        <p>you can only say yes <span aria-hidden="true">🤭</span> </p>
      `;
    }
      
    // STEP 3: Click YES to reveal details link
    else if (interactionStep === 2 && answer === "yes") {
      interactionStep = 3;

      responseFeedback.innerHTML = `
        <a href="#" class="details-link" id="details-link">
          click here for details 
        </a>
      `;
    }

    // STEP 4: If they try NO again, show the warning
    else if (interactionStep === 3 && answer === "no") {
      interactionStep = 2;

      responseFeedback.innerHTML = `
        <p>you can only say yes <span aria-hidden="true">🤭</span></p>
      `;
    }

    // If they click NO before starting
    else if (interactionStep === 0 && answer === "no") {
      interactionStep = 2;

      responseFeedback.innerHTML = `
        <p>you can only say yes <span aria-hidden="true">🤭</span> </p>
      `;
    }

    responseFeedback.hidden = false;
    responseFeedback.classList.remove("is-yes", "is-no");
    responseFeedback.classList.add(
      answer === "yes" ? "is-yes" : "is-no"
    );

    deliveryStatus.textContent = "Invitation response updated.";
  });
});

// STEP 4: Reveal the next letter
responseFeedback.addEventListener("click", (event) => {
  if (event.target.id === "details-link") {
    event.preventDefault();

    responseFeedback.innerHTML = `
      <div class="letter-reveal">
        <p class="letter-title">♡ a little note for you ♡</p>

        <p>
          Dear Jadrian,
        </p>

        <p>
          I'm really looking forward to spending
          time with you.
        </p>

        <p>
          Here's to making more memories together!
        </p>

        <p>With love,</p>
        <p>Julia ♥ </p>

        <div class="itinerary-links">
          <a
            href="./assets/birthday-itinerary-en.png"
            target="_blank"
            rel="noopener noreferrer"
            class="itinerary-button"
          >
            ♡ View English Itinerary
          </a>
        
          <a
            href="./assets/birthday-itinerary-ch.png"
            target="_blank"
            rel="noopener noreferrer"
            class="itinerary-button"
          >
            ♡ 查看中文行程
          </a>
        </div>
      </div>
    `;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && invitation.classList.contains("is-open")) {
    setInvitationOpen(false);
    envelopeButton.focus();
  }
});

// Start the initial envelope delivery when the page loads
replayDelivery();

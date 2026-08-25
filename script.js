const contactDialog =
    document.getElementById("contactDialog");


const openContactButton =
    document.getElementById("openContact");


const closeContactButton =
    document.getElementById("closeContact");


const contactForm =
    document.getElementById("contact-form");



/* ========================================
   OPEN CONTACT MODAL
======================================== */

openContactButton.addEventListener(
    "click",
    function () {

        contactDialog.showModal();

        document.body.classList.add(
            "modal-open"
        );

    }
);



/* ========================================
   CLOSE CONTACT MODAL
======================================== */

closeContactButton.addEventListener(
    "click",
    function () {

        contactDialog.close();

    }
);



/* ========================================
   REMOVE SCROLL LOCK WHEN CLOSED
======================================== */

contactDialog.addEventListener(
    "close",
    function () {

        document.body.classList.remove(
            "modal-open"
        );

    }
);



/* ========================================
   CLOSE MODAL WHEN CLICKING OUTSIDE
======================================== */

contactDialog.addEventListener(
    "click",
    function (event) {


        const rectangle =
            contactDialog.getBoundingClientRect();


        const clickedInside =

            event.clientX >= rectangle.left &&
            event.clientX <= rectangle.right &&
            event.clientY >= rectangle.top &&
            event.clientY <= rectangle.bottom;


        if (!clickedInside) {

            contactDialog.close();

        }

    }
);



/* ========================================
   CONTACT FORM SUBMISSION
======================================== */

const formStatus =
    document.getElementById("formStatus");


contactForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        const submitButton =
            contactForm.querySelector(
                ".submit-button"
            );


        submitButton.disabled = true;

        submitButton.textContent =
            "Sending...";


        formStatus.textContent =
            "";


        try {

            const formData =
                new FormData(contactForm);


            const response =
                await fetch(
                    contactForm.action,
                    {
                        method: "POST",

                        body: formData,

                        headers: {
                            "Accept":
                                "application/json"
                        }
                    }
                );


            if (response.ok) {

                formStatus.textContent =
                    "Message sent successfully. Thank you!";


                formStatus.classList.remove(
                    "error"
                );


                formStatus.classList.add(
                    "success"
                );


                contactForm.reset();


                setTimeout(
                    function () {

                        contactDialog.close();

                        formStatus.textContent =
                            "";

                    },
                    2500
                );

            }

            else {

                throw new Error(
                    "Form submission failed."
                );

            }

        }

        catch (error) {

            formStatus.textContent =
                "Something went wrong. Please try again.";


            formStatus.classList.remove(
                "success"
            );


            formStatus.classList.add(
                "error"
            );

        }

        finally {

            submitButton.disabled =
                false;


            submitButton.textContent =
                "Send Message";

        }

    }
);
const leadForm = document.getElementById("leadForm");
const leadStatus = document.getElementById("leadStatus");

if (leadForm && leadStatus) {

    const button = leadForm.querySelector(".lead-button");

    button.disabled = false;

    leadForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (button.disabled) return;

        const formData = new FormData(leadForm);

        const data = {
            name: formData.get("name").trim(),
            phone: formData.get("phone").trim(),
            message: formData.get("message").trim(),
            consent: formData.get("consent") === "on",
            website: formData.get("website")
        };

        const digits = data.phone.replace(/\D/g, "");

        if (!/^\+?[\d\s()-]+$/.test(data.phone) ||
            digits.length < 7 || digits.length > 15) {

            leadStatus.textContent =
                "Введіть коректний номер телефону.";

            leadStatus.className = "error";
            return;
        }

        if (data.name.length < 2 ||
            data.message.length < 10) {

            leadStatus.textContent =
                "Перевірте ім'я та опис проєкту.";

            leadStatus.className = "error";
            return;
        }

        button.disabled = true;
        button.textContent = "Надсилаємо...";

        leadStatus.className = "loading";
        leadStatus.textContent = "Зачекайте, будь ласка.";

        try {

            const response = await fetch(
                "https://teren-leads.bonto.page/api/leads",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(data),

                    signal: AbortSignal.timeout(30000)
                }
            );

            const result = await response.json();

            if (!response.ok || result.ok !== true) {
                throw new Error("Помилка надсилання");
            }

            leadStatus.className = "success";
            leadStatus.textContent =
                "Дякуємо! Вашу заявку надіслано.";

            leadForm.reset();

        } catch (error) {

            leadStatus.className = "error";

            leadStatus.textContent =
                "Не вдалося підтвердити надсилання. " +
                "Зв'яжіться з нами через Telegram.";

        } finally {

            button.disabled = false;
            button.textContent = "Надіслати заявку ↗";

        }

    });

}
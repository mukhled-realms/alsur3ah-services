(() => {
  "use strict";

  const card = document.getElementById("worker-stop-card");
  const progress = document.getElementById("overlay-progress");
  if (!card) return;

  card.setAttribute("aria-live", "polite");

  function text(tag, value) {
    const element = document.createElement(tag);
    element.textContent = value;
    return element;
  }

  function heading(title) {
    const element = text("h2", title);
    element.id = "task-title";
    return element;
  }

  if (typeof MARSAD_DEMO === "undefined") {
    card.replaceChildren(
      heading("الطلبات المتاحة"),
      text("p", "تعذّر تحميل بيانات التجربة.")
    );
    return;
  }

  const { orders, stops } = MARSAD_DEMO;
  let acceptedOrderId = null;

  function render() {
    if (progress) {
      progress.textContent = acceptedOrderId ? "1 / 1" : "0 / 1";
    }

    const order = acceptedOrderId
      ? orders.find(item => item.id === acceptedOrderId)
      : orders.find(item => item.status === "available");

    if (!order) {
      card.replaceChildren(
        heading("الطلبات المتاحة"),
        text("p", "ما فيه طلبات متاحة الآن.")
      );
      return;
    }

    const stop = stops.find(item => item.id === order.stopId);
    if (!stop) {
      card.replaceChildren(
        heading("الطلبات المتاحة"),
        text("p", "موقع البقالة غير موجود في بيانات التجربة.")
      );
      return;
    }

    const destination = text("p", `${stop.name} · ${stop.district}`);

    if (acceptedOrderId) {
      card.replaceChildren(
        heading("مهمتي التجريبية"),
        destination,
        text("p", "تم قبول الطلب في هذه المعاينة فقط."),
        text("p", stop.deliveryNote || "لا توجد ملاحظة للاستلام.")
      );
      return;
    }

    const accept = text("button", "قبول الطلب التجريبي");
    accept.type = "button";
    accept.addEventListener("click", () => {
      acceptedOrderId = order.id;
      render();
      const title = document.getElementById("task-title");
      title.tabIndex = -1;
      title.focus();
    });

    card.replaceChildren(
      heading("الطلبات المتاحة"),
      destination,
      text("p", `نوع المهمة: ${order.type}`),
      accept
    );
  }

  render();
})();

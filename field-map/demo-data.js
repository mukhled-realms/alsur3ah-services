// بيانات وهمية لاختبار مرصد الميدان. ليست طلبات حقيقية.
const MARSAD_DEMO = {
  mode: "demo",
  stops: [
    {
      id: "STORE-1000",
      name: "بقالة 1000",
      district: "حي الندوة",
      deliveryNote: "مدخل جانبي تجريبي"
    }
  ],
  orders: [
    {
      id: "DEMO-001",
      stopId: "STORE-1000",
      type: "توصيل",
      status: "available",
      assignedWorkerId: null
    }
  ]
};

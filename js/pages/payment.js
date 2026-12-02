
const orders = JSON.parse(
  localStorage.getItem("slatemarket-orders")
) || [];

const params = new URLSearchParams(window.location.search);
const orderId = params.get("order");

const order = orders.find(item => item.orderId === orderId);

const detail = document.getElementById("payment-detail");
const payButton = document.getElementById("pay-button");

function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(amount);
}

if (!order) {
  detail.innerHTML = `
    <p class="rounded-xl bg-red-50 p-4 text-sm text-red-600">
      Pesanan tidak ditemukan. Silakan periksa kembali pesanan Anda.
    </p>
  `;
} else {
  detail.innerHTML = `
    <div class="space-y-4">
      <div>
        <p class="text-sm text-slate-500">Nomor Pesanan</p>
        <p class="font-bold">${order.orderId}</p>
      </div>

      <div>
        <p class="text-sm text-slate-500">Metode Pembayaran</p>
        <p class="font-semibold">${order.paymentMethod}</p>
      </div>

      <div class="border-t border-slate-200 pt-4">
        <div class="flex justify-between text-sm">
          <span>Subtotal</span>
          <span>${formatRupiah(order.subtotal)}</span>
        </div>

        <div class="mt-2 flex justify-between text-sm">
          <span>Ongkos Kirim</span>
          <span>${formatRupiah(order.shippingCost)}</span>
        </div>

        <div class="mt-4 flex justify-between border-t border-slate-200 pt-4">
          <span class="font-bold">Total Pembayaran</span>
          <span class="text-lg font-bold">${formatRupiah(order.total)}</span>
        </div>
      </div>

      <p class="rounded-xl bg-yellow-50 p-4 text-sm text-yellow-700">
        Status pembayaran: ${order.paymentStatus || order.status}
      </p>
    </div>
  `;

  if (order.paymentStatus === "Berhasil") {
    payButton.classList.add("hidden");
  } else {
    payButton.classList.remove("hidden");
  }
}

payButton.addEventListener("click", () => {
  if (!order) return;

  order.status = "Berhasil";
  order.paymentStatus = "Berhasil";
  order.paidAt = new Date().toISOString();

  localStorage.setItem(
    "slatemarket-orders",
    JSON.stringify(orders)
  );

  

  window.location.href = "orders.html";
});

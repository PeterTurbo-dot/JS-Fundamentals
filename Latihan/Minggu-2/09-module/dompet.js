export function buatDompet(saldoAwal) {
  let saldo = saldoAwal;
  return {
    tambah: function (nominal) {
      if (Number.isNaN(nominal)) {
        throw new Error("Nominal tidak valid");
      }
      if (nominal <= 0) {
        throw new Error("Nominal tidak valid");
      }
      saldo += nominal;
      return saldo;
    },
    ambil: function (nominal) {
      if (Number.isNaN(nominal)) {
        throw new Error("Nominal tidak valid");
      }
      if (nominal <= 0) {
        throw new Error("Nominal tidak valid");
      } else if (nominal > saldo) {
        throw new Error("Saldo tidak cukup");
      }
      saldo -= nominal;
      return saldo;
    },
    cekSaldo: function () {
      return saldo;
    },
  };
}

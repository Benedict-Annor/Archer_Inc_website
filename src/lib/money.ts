/** 1416.96 becomes ₵1,416.96. Written out by hand so the server and every browser agree. */
export const cedis = (n: number) => "₵" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

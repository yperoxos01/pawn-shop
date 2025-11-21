export const fmtEUR = (cents:number) => new Intl.NumberFormat('el-GR', { style: 'currency', currency: 'EUR' }).format(cents/100)

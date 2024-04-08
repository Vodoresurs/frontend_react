export function formatPrice(price: string) {
    const formatted = new Intl.NumberFormat('ru-RU').format(+price)
    return formatted
}

export function formatPhone(phone: string) {
    return phone.replace(/\D+/g, '').replace(/(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})/, '+$1 ($2) $3-$4-$5');
}
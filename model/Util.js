// Utility function to generate the next ID in a sequence
const generateNextID = (array, prefix) => {
    if (!array || array.length === 0) return prefix + "001";
    const last = array[array.length - 1];
    let lastID = last.id || last.code || last.orderId;
    if (!lastID) {
        lastID = Object.values(last).find(v => typeof v === 'string' && v.startsWith(prefix)) || (prefix + "000");
    }
    const number = parseInt(lastID.substring(prefix.length)) + 1;
    return prefix + number.toString().padStart(3, '0');
};

export { generateNextID };
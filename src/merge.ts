export function merge(
    collection_1: number[],
    collection_2: number[],
    collection_3: number[]
): number[] {
    const result: number[] = [];

    let i = 0;
    let j = 0;
    let k = collection_3.length - 1;

    while (i < collection_1.length || j < collection_2.length || k >= 0) {
        const current_a = i < collection_1.length ? (collection_1[i] ?? Infinity) : Infinity;
        const current_b = j < collection_2.length ? (collection_2[j] ?? Infinity) : Infinity;
        const current_c = k >= 0 ? (collection_3[k] ?? Infinity) : Infinity;

        if (current_a <= current_b && current_a <= current_c) {
            result.push(current_a);
            i++;
        } else if (current_b <= current_a && current_b <= current_c) {
            result.push(current_b);
            j++;
        } else {
            result.push(current_c);
            k--;
        }
    }

    return result;
}
export default function setlayout(root) {
    const nodes = [];
    const edges = [];

    const traverse = (node, x, y, offset) => {
        if (!node) return;

        nodes.push({ value: node.val, x, y });

        if (node.left) {
            edges.push({
                x1: x,
                y1: y,
                x2: x - offset,
                y2: y + 80
            });

            traverse(node.left, x - offset, y + 80, offset / 1.8);
        }

        if (node.right) {
            edges.push({
                x1: x,
                y1: y,
                x2: x + offset,
                y2: y + 80
            });

            traverse(node.right, x + offset, y + 80, offset / 1.8);
        }
    };

    traverse(root, 400, 50, 200);
    return { nodes, edges };
}

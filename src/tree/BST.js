class BSTNode {
    constructor(value) {
        this.val = value;
        this.left = null;
        this.right = null;
    }
}
export class BST {
    constructor() {
        this.root = null;
    }
    insert(value) {
        if (!this.root) {
            this.root = new BSTNode(value);
            return;
        }
        let curr = this.root;
        while (true) {
            if (value < curr.val) {
                if (!curr.left) {
                    curr.left = new BSTNode(value);
                    break;
                }
                curr = curr.left;
            }
            else {
                if (!curr.right) {
                    curr.right = new BSTNode(value);
                    break;
                }
                curr = curr.right;
            }
        }
    }
    search(value, highlightPath = []) {
        let curr = this.root;
        while (curr) {
            highlightPath.push(curr.val);
            if (value === curr.val) {
                return { found: true, highlightPath };
            }
            curr = value < curr.val ? curr.left : curr.right;
        }
        return { found: false, highlightPath };
    }
    inordertrav(){
        const step=[]
        function dfs(node){
            if(!node){
                return;
            }
            dfs(node.left);
            step.push(node);
            dfs(node.right);
        }
        dfs(this.root);
        return step;
    }
    preordertrav(){
        const step=[]
        function dfs(node) {
            if(!node){
                return;
            }
            step.push(node);
            dfs(node.left);
            dfs(node.right);
        }
        dfs(this.root);
        return step;
    }
    postordertrav(){
        const step=[]
        function dfs(node) {
            if(!node){
                return;
            }
            dfs(node.left);
            dfs(node.right);
            step.push(node);
        }
        dfs(this.root);
        return step;
    }
    levelordertrav(){
        const step=[]
        if(!this.root){
            return step;
        }
        const q=[this.root]
        while(q.length){
            const node=q.shift();//shift-->pop ka bhai..unshift->push ka bhai
            step.push(node);
            if(node.left){
                q.push(node.left);
            }
            if(node.right){
                q.push(node.right);
            }
        }
        return step;
    }

}
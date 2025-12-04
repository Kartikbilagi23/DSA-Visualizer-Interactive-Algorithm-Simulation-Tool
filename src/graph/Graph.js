//set--->.has .get

class DSU{
    constructor(nodes){
        this.parent={}
        this.rank={};

        nodes.forEach(n=>{
            this.parent[n]=n;
            this.rank[n]=0;
        })
    }
    find(x){
        if(this.parent[x]!==x){
            this.parent[x]=this.find(this.parent[x]);
        }
        return this.parent[x];
    }
    union(a,b){
        let pa=this.find(a);
        let pb=this.find(b);
        if(pa==pb){
            return false
        }
        else if(this.rank[pa]<this.rank[pb]){
            this.parent[pa]=pb;
        }
        else if(this.rank[pb]<this.rank[pa]){
            this.parent[pb]=pa;
        }
        else{
            this.parent[pb]=pa;
            this.rank[pa]++;
        }
        return true;
    }
}

export class Graph {
    constructor() {
        this.nodes = new Set();
        this.adjlist = new Map();
        this.position = new Map();
    }
hasCycleUndirected() {
    const visited = new Set();
    const steps = [];

    const dfs = (node, parent) => {
        visited.add(node);

        for (const { node: neigh } of this.adjlist.get(node)) {
            steps.push({ src: node, dest: neigh }); // for animation
            if (!visited.has(neigh)) {
                if (dfs(neigh, node)) return true;
            } else if (neigh !== parent) {
                // visited neighbor that is not parent => cycle
                return true;
            }
        }

        return false;
    };

    for (const node of this.nodes) {
        if (!visited.has(node)) {
            if (dfs(node, null)) return { hasCycle: true, steps };
        }
    }

    return { hasCycle: false, steps };
}
    getadjlist(){
        const result={};
        this.adjlist.forEach((neigh,src)=>{
            result[src]=neigh.map(n=>({
                node:n.node,
                weight:n.weight
            }))
        })
        return result;
    }

    getalledges(){
        const edges=[]
        this.adjlist.forEach((neigh,src)=>{
            neigh.forEach(({node:dest,weight})=>{
                if(src<dest){
                    edges.push({src,dest,weight});
                }
            })
        })
        return edges;
    }
    kruskal(){
        const edges=this.getalledges();
        edges.sort((a,b)=>a.weight-b.weight);//sort by weight

        const dsu=new DSU(this.nodes);
        const mststeps=[]//for animation
        const mstedges=[]

        for(let e of edges){
            if(dsu.union(e.src,e.dest)){
                mststeps.push({src:e.src,dest:e.dest});
                mstedges.push(e);
            }
        }
        return mststeps;
    }
    addnodes(node, x = Math.random() * 600, y = Math.random() * 400) {
        this.nodes.add(node);

        if (!this.adjlist.has(node)) this.adjlist.set(node, []);
        if (!this.position.has(node)) this.position.set(node, { x, y });
    }

    addEdge(src, dest, weight = 1, directed = false) {
        if (!this.adjlist.has(src)) this.addnodes(src);
        if (!this.adjlist.has(dest)) this.addnodes(dest);

        // store only weighted neighbor objects
        this.adjlist.get(src).push({ node: dest, weight });

        if (!directed) {
            this.adjlist.get(dest).push({ node: src, weight });
        }
    }

    bfs(start) {
        if (!start) return [];
        const q = [start];
        const visited = new Set([start]);
        const steps = [];

        while (q.length) {
            const node = q.shift();
            steps.push(node);

            for (const neighbor of this.adjlist.get(node)) {
                if (!visited.has(neighbor.node)) {
                    visited.add(neighbor.node);
                    q.push(neighbor.node);
                    steps.push({src:node,dest:neighbor.node})
                }
            }
        }
        return steps;
    }

    dfs(start) {
        if (!start) return [];
        const visited = new Set();
        const steps = [];

        const dfsutil = (node) => {
            visited.add(node);
            steps.push(node);
            for (const neighbor of this.adjlist.get(node)) {
                if (!visited.has(neighbor.node)) {
                    steps.push({src:node,dest:neighbor.node})
                    dfsutil(neighbor.node);
                }
            }
        };

        dfsutil(start);
        return steps;
    }

    dijkstra(start) {
        if (!start) return [];
        const dist = {};
        const steps = [];

        this.nodes.forEach(n => dist[n] = Infinity);
        dist[start] = 0;

        const visited = new Set();
        const pq = [[0, start]];

        while (pq.length) {
            pq.sort((a, b) => a[0] - b[0]);
            const [d, node] = pq.shift();

            if (visited.has(node)) continue;

            visited.add(node);
            steps.push(node);

            for (const { node: neigh, weight } of this.adjlist.get(node)) {
                const nd = d + weight;
                if (nd < dist[neigh]) {
                    dist[neigh] = nd;
                    pq.push([nd, neigh]);
                    steps.push({src:node,dest:neigh})
                }
            }
        }

        return steps;
    }
}
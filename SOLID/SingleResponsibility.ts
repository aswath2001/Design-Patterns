class BlogPost {
    title: string;
    content: string;

    constructor(title: string, content: string) {
        this.title = title;
        this.content = content;
    }

}

class BlogPostDisplay {
    post: BlogPost;

    constructor(_post: BlogPost) {
        this.post = _post;
    }

    displayHTML() {
        return `<h1>${this.post.title}</h1><p>${this.post.content}</p>`;
    }
}

class BlogPostManager {
    posts: BlogPost[] = [];
    constructor() {
        this.posts = [];
    }
    // Methods related to content management
    createPost(post: BlogPost) {
        // Implementation here
    }

    updatePost() {
        // Implementation here
    }

    deletePost() {
        // Implementation here
    }
}
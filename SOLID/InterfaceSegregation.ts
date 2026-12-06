// creating posts
// commenting posts
// sharing posts
// Admin - 3
// Regular -2

interface post {
    message: string;
    comment: string[];
    share: string[];
}

interface createPost {
    createPost(post: string): string;
}

interface commentPost {
    commentPost(post: string, comment: string): string;
}

interface sharePost {
    sharePost(post: string): string;
}

class Admin implements createPost, commentPost, sharePost {
    createPost(post: string): string {
        return `${post}`
    }
    commentPost(post: string, comment: string): string {
        return `${post} with ${comment}`
    }
    sharePost(post: string): string {
        return `post shared ${post}`

    }
}

class Regular implements createPost, commentPost {
    createPost(post: string): string {
        return `${post}`
    }
    commentPost(post: string, comment: string): string {
        return `${post} with ${comment}`
    }
}
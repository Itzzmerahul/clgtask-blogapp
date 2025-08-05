import React from 'react';

// --- Helper Data & Functions ---

// Initial sample data for the blog posts
const initialPosts = [
    {
        id: 1,
        title: "The Renaissance of Vinyl: A Modern Collector's Guide",
        author: "Alex Meridian",
        date: "2024-08-01",
        content: "The crackle of a needle hitting a vinyl record is a sound that resonates with nostalgia and authenticity. In an age of digital streams, the tangible experience of vinyl has made a remarkable comeback. This guide explores the essentials for any aspiring collector, from choosing your first turntable to sourcing rare finds. We'll delve into the nuances of sound quality, the art of record care, and the vibrant community that keeps this beloved format spinning. Whether you're a seasoned audiophile or a curious newcomer, discover why vinyl is more than just music—it's a culture.",
    },
    {
        id: 2,
        title: "Urban Gardening: Cultivating Green Spaces in Concrete Jungles",
        author: "Jasmine Kaur",
        date: "2024-07-28",
        content: "The concrete jungle doesn't have to be devoid of nature. Urban gardening is a growing movement that transforms balconies, rooftops, and windowsills into lush, productive ecosystems. This post provides practical tips for starting your own urban garden, covering everything from container selection and soil composition to choosing the right plants for your environment. Learn about vertical gardening techniques to maximize space and companion planting to deter pests naturally. Join us in bringing a touch of green to your city life and reaping the rewards of homegrown produce.",
    },
    {
        id: 3,
        title: "The Art of Minimalist Web Design: Less is More",
        author: "Leo Chen",
        date: "2024-07-25",
        content: "Minimalism in web design is not about stripping away elements randomly; it's a deliberate philosophy focused on clarity and user experience. By embracing negative space, clean typography, and a limited color palette, designers can create interfaces that are both beautiful and highly functional. This article breaks down the core principles of minimalist design, showcasing examples of websites that master the art of simplicity. We'll explore how to guide user attention effectively, improve loading times, and create a calming, intuitive digital environment. Discover how 'less is more' can lead to a more powerful and engaging user journey.",
    },
];

// --- React Components ---

// Header Component: Displays the blog title and navigation
const Header = ({ onNewPostClick }) => (
    <header className="bg-gray-900/80 backdrop-blur-sm text-white sticky top-0 z-50 shadow-lg border-b border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
                <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
                    The Modern Chronicle
                </h1>
                <button
                    onClick={onNewPostClick}
                    className="group relative inline-flex items-center justify-center px-6 py-2 text-sm font-medium text-white bg-gray-800 border border-gray-700 rounded-lg shadow-sm hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-300 ease-in-out overflow-hidden"
                >
                    <span className="absolute left-0 top-0 w-full h-full bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span className="relative z-10 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                        </svg>
                        New Post
                    </span>
                </button>
            </div>
        </div>
    </header>
);

// PostCard Component: Displays a summary of a single post
const PostCard = ({ post, onPostClick }) => {
    const snippet = post.content.substring(0, 150) + "...";
    return (
        <div 
            onClick={() => onPostClick(post)}
            className="bg-gray-800 rounded-xl shadow-lg overflow-hidden cursor-pointer transform hover:-translate-y-2 transition-transform duration-300 ease-in-out border border-gray-700 hover:border-indigo-500"
        >
            <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-100 mb-2">{post.title}</h2>
                <p className="text-sm text-gray-400 mb-4">By {post.author} on {post.date}</p>
                <p className="text-gray-300 leading-relaxed">{snippet}</p>
            </div>
            <div className="px-6 pb-4">
                 <span className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors duration-200">Read More &rarr;</span>
            </div>
        </div>
    );
};

// PostList Component: Renders a list of PostCards
const PostList = ({ posts, onPostClick }) => (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map(post => (
                <PostCard key={post.id} post={post} onPostClick={onPostClick} />
            ))}
        </div>
    </div>
);

// CreatePost Component: A form to add a new blog post
const CreatePost = ({ onAddPost, onCancel }) => {
    const [title, setTitle] = React.useState('');
    const [author, setAuthor] = React.useState('');
    const [content, setContent] = React.useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !author || !content) {
            // A more user-friendly notification could be added here
            console.error("All fields are required.");
            return;
        }
        const newPost = {
            id: Date.now(),
            title,
            author,
            date: new Date().toISOString().split('T')[0],
            content
        };
        onAddPost(newPost);
    };

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="bg-gray-800 rounded-lg shadow-2xl p-8 w-full max-w-2xl m-4 border border-gray-700 transform transition-all duration-300 ease-in-out scale-95 animate-fade-in-up">
                <h2 className="text-3xl font-bold text-white mb-6">Create a New Post</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-300">Title</label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            placeholder="The Future of AI"
                        />
                    </div>
                    <div>
                        <label htmlFor="author" className="block text-sm font-medium text-gray-300">Author</label>
                        <input
                            type="text"
                            id="author"
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            placeholder="Your Name"
                        />
                    </div>
                    <div>
                        <label htmlFor="content" className="block text-sm font-medium text-gray-300">Content</label>
                        <textarea
                            id="content"
                            rows="10"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            placeholder="Write your masterpiece..."
                        ></textarea>
                    </div>
                    <div className="flex justify-end space-x-4">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-6 py-2 text-sm font-medium text-gray-300 bg-gray-600 border border-transparent rounded-lg hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-500 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="group relative inline-flex items-center justify-center px-6 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-lg shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition-all duration-300 ease-in-out"
                        >
                            Publish Post
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// SinglePostView Component: Displays the full content of a post
const SinglePostView = ({ post, onBack, onDelete }) => (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
        <div className="bg-gray-800 rounded-lg shadow-xl p-8 md:p-12 border border-gray-700">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">{post.title}</h1>
            <p className="text-md text-gray-400 mb-8">By <span className="text-indigo-400 font-semibold">{post.author}</span> on {post.date}</p>
            <div className="prose prose-lg prose-invert max-w-none text-gray-300 leading-relaxed">
                {post.content.split('\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
            </div>
            <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                <button
                    onClick={onBack}
                    className="px-6 py-2 text-sm font-medium text-indigo-300 bg-transparent border border-indigo-400 rounded-lg hover:bg-indigo-900/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition-colors"
                >
                    &larr; Back to All Posts
                </button>
                <button
                    onClick={() => onDelete(post.id)}
                    className="px-6 py-2 text-sm font-medium text-red-400 bg-transparent border border-red-500 rounded-lg hover:bg-red-900/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-red-500 transition-colors"
                >
                    Delete Post
                </button>
            </div>
        </div>
    </div>
);

// Main App Component
export default function App() {
    // State management
    const [posts, setPosts] = React.useState(initialPosts);
    const [currentView, setCurrentView] = React.useState('list'); // 'list', 'create', 'single'
    const [selectedPost, setSelectedPost] = React.useState(null);

    // Handlers for view changes
    const handleNewPostClick = () => setCurrentView('create');
    const handlePostClick = (post) => {
        setSelectedPost(post);
        setCurrentView('single');
    };
    const handleBackToList = () => {
        setSelectedPost(null);
        setCurrentView('list');
    };

    // Handlers for data manipulation
    const handleAddPost = (newPost) => {
        setPosts([newPost, ...posts]);
        setCurrentView('list');
    };

    const handleDeletePost = (postId) => {
        // A confirmation dialog would be a good addition here
        setPosts(posts.filter(post => post.id !== postId));
        handleBackToList();
    };

    // Render logic based on current view
    const renderContent = () => {
        switch (currentView) {
            case 'single':
                return <SinglePostView post={selectedPost} onBack={handleBackToList} onDelete={handleDeletePost} />;
            case 'list':
            default:
                return <PostList posts={posts} onPostClick={handlePostClick} />;
        }
    };

    return (
        <div className="bg-gray-900 min-h-screen font-sans text-gray-200">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800;900&display=swap');
                body { font-family: 'Inter', sans-serif; }
                .prose-invert a { color: #818cf8; }
                .prose-invert a:hover { color: #a5b4fc; }
                .animate-fade-in { animation: fadeIn 0.5s ease-in-out; }
                .animate-fade-in-up { animation: fadeInUp 0.5s ease-in-out; }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
            `}</style>
            
            <Header onNewPostClick={handleNewPostClick} />
            
            <main>
                {renderContent()}
            </main>

            {currentView === 'create' && (
                <CreatePost onAddPost={handleAddPost} onCancel={handleBackToList} />
            )}

            <footer className="bg-gray-900 border-t border-gray-800 mt-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} The Modern Chronicle. All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    );
}

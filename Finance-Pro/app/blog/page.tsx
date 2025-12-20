import NavbarAuthenticated from "../components/NavbarAuthenticated";
export default function BlogsPage() {
  const blogs = [
    {
      title: "How to Track Expenses Effectively",
      description:
        "Learn simple strategies to monitor daily expenses and improve your financial habits.",
      date: "Jan 10, 2025",
    },
    {
      title: "Beginner’s Guide to Personal Finance",
      description:
        "A complete beginner-friendly guide to managing money with confidence.",
      date: "Feb 2, 2025",
    },
    {
      title: "Why Investment Tracking Matters",
      description:
        "Understand how tracking investments helps you make smarter decisions.",
      date: "Mar 5, 2025",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16">
        <NavbarAuthenticated />
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-10">
          FinancePro Blogs
        </h1>

        <div className="grid gap-8">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <p className="text-sm text-gray-500 mb-2">{blog.date}</p>
              <h2 className="text-xl font-semibold text-blue-900 mb-2">
                {blog.title}
              </h2>
              <p className="text-gray-600">{blog.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

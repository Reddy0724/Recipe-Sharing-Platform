export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <header className="border-b border-orange-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-orange-600">RecipeShare</h1>
            </div>
            <nav className="flex items-center gap-4">
              <button className="px-4 py-2 text-gray-700 hover:text-orange-600 transition-colors">
                Browse Recipes
              </button>
              <button className="px-4 py-2 text-gray-700 hover:text-orange-600 transition-colors">
                Login
              </button>
              <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                Sign Up
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Discover & Share Amazing Recipes
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join our community of food lovers. Share your favorite recipes, explore new cuisines, and find inspiration for your next meal.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search recipes, ingredients, or cuisines..."
                className="w-full px-6 py-4 pl-12 rounded-full border-2 border-orange-200 focus:border-orange-500 focus:outline-none text-lg shadow-sm"
              />
              <svg
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button className="px-4 py-2 bg-white border border-orange-200 rounded-full text-gray-700 hover:bg-orange-50 hover:border-orange-300 transition-colors">
              Italian
            </button>
            <button className="px-4 py-2 bg-white border border-orange-200 rounded-full text-gray-700 hover:bg-orange-50 hover:border-orange-300 transition-colors">
              Asian
            </button>
            <button className="px-4 py-2 bg-white border border-orange-200 rounded-full text-gray-700 hover:bg-orange-50 hover:border-orange-300 transition-colors">
              Desserts
            </button>
            <button className="px-4 py-2 bg-white border border-orange-200 rounded-full text-gray-700 hover:bg-orange-50 hover:border-orange-300 transition-colors">
              Vegetarian
            </button>
            <button className="px-4 py-2 bg-white border border-orange-200 rounded-full text-gray-700 hover:bg-orange-50 hover:border-orange-300 transition-colors">
              Quick & Easy
            </button>
          </div>
        </div>
      </section>

      {/* Featured Recipes Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Featured Recipes</h3>
          <p className="text-gray-600">Discover popular recipes from our community</p>
        </div>

        {/* Recipe Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Recipe Card 1 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-orange-200 to-orange-300"></div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-orange-600 font-medium">Italian</span>
                <span className="text-sm text-gray-500">30 min</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Classic Margherita Pizza</h4>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                A traditional Italian pizza with fresh tomatoes, mozzarella, and basil.
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-orange-200"></div>
                <span className="text-sm text-gray-600">By Chef Maria</span>
              </div>
            </div>
          </div>

          {/* Recipe Card 2 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-green-200 to-green-300"></div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-green-600 font-medium">Vegetarian</span>
                <span className="text-sm text-gray-500">20 min</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Fresh Garden Salad</h4>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                A healthy mix of seasonal vegetables with a light vinaigrette dressing.
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-green-200"></div>
                <span className="text-sm text-gray-600">By Chef Alex</span>
              </div>
            </div>
          </div>

          {/* Recipe Card 3 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-purple-200 to-purple-300"></div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-purple-600 font-medium">Dessert</span>
                <span className="text-sm text-gray-500">45 min</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Chocolate Brownie</h4>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                Rich and fudgy chocolate brownies perfect for any occasion.
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-purple-200"></div>
                <span className="text-sm text-gray-600">By Chef Sarah</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Ready to Share Your Recipes?</h3>
          <p className="text-orange-100 text-lg mb-6">
            Join thousands of food enthusiasts sharing their favorite recipes
          </p>
          <button className="px-8 py-3 bg-white text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition-colors">
            Get Started Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm mb-4 md:mb-0">
              © 2025 RecipeShare. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-600 hover:text-orange-600 text-sm transition-colors">
                About
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-600 text-sm transition-colors">
                Contact
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-600 text-sm transition-colors">
                Privacy
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-600 text-sm transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

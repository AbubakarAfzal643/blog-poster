const CategoryFilter = ({selectedCategory , setSelectedCategory , categories}) => {
  return (
    <div className="flex space-x-2 justify-center mt-4">
      {categories.map((cat) => (
        <button
        key={cat}
        onClick={() => {
            setSelectedCategory(cat)
        }}
        className= {`px-3 py-1 rounded-full 
            ${selectedCategory === cat ? "bg-yellow-800 text-white" : "bg-yellow-200 text-yellow-800 hover:bg-yellow-300"}`
        }
        >
            {cat}
        </button>
        ))}
    </div>
  )
}

export default CategoryFilter
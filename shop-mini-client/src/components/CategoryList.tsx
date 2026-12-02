
interface CategoryListProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

function CategoryList({
  categories,
  activeCategory,
  onSelect
}: CategoryListProps) {
  return (
    <div className="category-list">
      {categories.map((category) => (
        <button
          key={category}
          className={
            activeCategory === category
              ? "category-btn active"
              : "category-btn"
          }
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryList;

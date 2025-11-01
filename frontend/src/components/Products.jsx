import React, { useEffect, useState } from "react";
import styled from "styled-components";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showFilters, setShowFilters] = useState(true);
  const [filters, setFilters] = useState({
    men: false,
    women: false,
    kids: false,
  });

  // Fetch products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // Apply filters when checkboxes change
  useEffect(() => {
    let filtered = [...products];
    const activeFilters = Object.keys(filters).filter((key) => filters[key]);

    if (activeFilters.length > 0) {
      filtered = products.filter((product) => {
        if (filters.men && product.category.includes("men")) return true;
        if (filters.women && product.category.includes("women")) return true;
        if (filters.kids && product.category.includes("kid")) return true;
        return false;
      });
    }

    setFilteredProducts(filtered);
  }, [filters, products]);

  // Handle checkbox change
  const handleFilterChange = (filterName) => {
    setFilters((prev) => ({ ...prev, [filterName]: !prev[filterName] }));
  };

  const handleUnselectAll = () => {
    setFilters({ men: false, women: false, kids: false });
  };

  return (
    <MainContainer>
      {/* Top Bar */}
      <TopBar>
        <LeftSection>
          <ItemsCount>{filteredProducts.length} ITEMS</ItemsCount>
          <HideButton onClick={() => setShowFilters(!showFilters)}>
            {showFilters ? "HIDE FILTER" : "SHOW FILTER"}
          </HideButton>
        </LeftSection>

        <SortSection>
          <label htmlFor="sort">RECOMMENDED ▼</label>
          <Dropdown id="sort">
            <option>Recommended</option>
            <option>Newest First</option>
            <option>Popular</option>
            <option>Price: High to Low</option>
            <option>Price: Low to High</option>
          </Dropdown>
        </SortSection>
      </TopBar>

      <Divider />

      {/* Layout */}
      <Layout>
        {/* Sidebar Filters */}
        {showFilters && (
          <Sidebar>
            <FilterSection>
              <FilterTitle>🧩 CUSTOMIZABLE</FilterTitle>
            </FilterSection>

            <FilterSection>
              <FilterTitle>🎯 IDEAL FOR</FilterTitle>
              <FilterText>All</FilterText>
              <FilterLink onClick={handleUnselectAll}>Unselect all</FilterLink>
              <CheckboxGroup>
                <label>
                  <input
                    type="checkbox"
                    checked={filters.men}
                    onChange={() => handleFilterChange("men")}
                  />{" "}
                  Men
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={filters.women}
                    onChange={() => handleFilterChange("women")}
                  />{" "}
                  Women
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={filters.kids}
                    onChange={() => handleFilterChange("kids")}
                  />{" "}
                  Baby & Kids
                </label>
              </CheckboxGroup>
            </FilterSection>

            <FilterSection>
              <FilterTitle>🎉 OCCASION</FilterTitle>
              <FilterText>All</FilterText>
            </FilterSection>

            <FilterSection>
              <FilterTitle>💼 WORK</FilterTitle>
              <FilterText>All</FilterText>
            </FilterSection>

            <FilterSection>
              <FilterTitle>🧵 FABRIC</FilterTitle>
              <FilterText>All</FilterText>
            </FilterSection>
          </Sidebar>
        )}

        {/* Product Grid */}
        <ProductSection $full={!showFilters}>
          <Grid>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((item) => (
                <Card key={item.id}>
                  <img src={item.image} alt={item.title} />
                  <h3>{item.title}</h3>
                  <p>{item.category}</p>
                  <Price>${item.price}</Price>
                </Card>
              ))
            ) : (
              <NoResults>No products match your filters.</NoResults>
            )}
          </Grid>
        </ProductSection>
      </Layout>
    </MainContainer>
  );
};

export default Products;

// ====================== STYLES ======================

const MainContainer = styled.section`
  background-color: #fff;
  font-family: "Arial", sans-serif;
  padding: 2rem 4rem;
  color: #111;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  font-weight: 700;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  gap: 1rem;
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const ItemsCount = styled.div`
  color: #000;
`;

const HideButton = styled.button`
  background: none;
  border: none;
  color: #777;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;

  &:hover {
    color: #000;
  }
`;

const SortSection = styled.div`
  position: relative;

  label {
    cursor: pointer;
    font-weight: 600;
  }
`;

const Dropdown = styled.select`
  position: absolute;
  top: 120%;
  right: 0;
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 0.5rem;
  width: 180px;
  display: none;
  font-size: 0.9rem;
  cursor: pointer;

  ${SortSection}:hover & {
    display: block;
  }
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #e0e0e0;
  margin: 1rem 0 2rem 0;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 2rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Sidebar = styled.aside`
  border-right: 1px solid #eee;
  padding-right: 1.5rem;

  @media (max-width: 900px) {
    border-right: none;
    border-bottom: 1px solid #eee;
    padding-bottom: 1.5rem;
  }
`;

const FilterSection = styled.div`
  margin-bottom: 2rem;
`;

const FilterTitle = styled.h3`
  font-size: 0.95rem;
  font-weight: 700;
  margin-bottom: 0.4rem;
`;

const FilterText = styled.p`
  color: #555;
  font-size: 0.9rem;
  margin-bottom: 0.4rem;
`;

const FilterLink = styled.a`
  font-size: 0.8rem;
  color: #9bb0aa;
  display: block;
  margin-bottom: 0.5rem;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

const CheckboxGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  label {
    font-size: 0.9rem;
    color: #333;


    input {
      margin-right: 8px;
    }
  }
`;

const ProductSection = styled.div`
  width: 100%;
  transition: all 0.3s ease;
  grid-column: ${(props) => (props.$full ? "1 / span 2" : "auto")};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 2fr));
  gap: 1.5rem;
`;

const Card = styled.div`
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
    transform: translateY(-3px);
  }

  img {
    width: 100%;
    height: 180px;
    object-fit: contain;
    margin-bottom: 1rem;
  }

  h3 {
    font-size: 1rem;
    color: #333;
    margin-bottom: 0.5rem;
    font-weight: 600;
  }

  p {
    color: #777;
    font-size: 0.85rem;
  }
`;

const Price = styled.span`
  font-weight: bold;
  display: block;
  margin-top: 0.5rem;
  color: #000;
  font-size: 1rem;
`;

const NoResults = styled.div`
  text-align: center;
  font-size: 1.1rem;
  color: #777;
  margin-top: 2rem;
`;

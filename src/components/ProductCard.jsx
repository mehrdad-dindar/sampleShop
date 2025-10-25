import React from "react";

class ProductCard extends React.Component {
    render() {
        const { name, isPremium, inStock } = this.props;
        return (
            <div className={"product-card"}>
                {isPremium ? (
                    <div className={"product-badge"}>Premium</div>
                ) : (
                    <div className={"product-badge"}>Basic</div>
                )}
                <div className={"product-tilt-effect"}>
                    <div className={"product-image"}>
                        <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Premium Watch" />
                    </div>
                </div>
                <div className={"product-info"}>
                    <div className={"product-category"}>Luxury Timepiece</div>
                    <h2 className={"product-title"}>{name}</h2>
                    <div className={"product-description"}>
                        <p>Precision engineering meets timeless design. Swiss movement with sapphire crystal and genuine leather band.</p>
                    </div>
                    <div className={"product-features"}>
                        <span className={"feature"}>Water Resistant</span>
                        <span className={"feature"}>5-Year Warranty</span>
                        <span className={"feature"}>Swiss Made</span>
                    </div>
                    <div className={"product-bottom"}>
                        <div className={"product-price"}>
                            <span className={"price-was"}>$1,299</span>
                            <span className={"price-now"}>$899</span>
                        </div>
                        <button className={"product-button"} disabled={!inStock}>
                            <span className={"button-text"}>Add to Cart</span>
                            <svg className={"button-icon"} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                                <line x1="3" y1="6" x2="21" y2="6"></line>
                                <path d="M16 10a4 4 0 0 1-8 0"></path>
                            </svg>
                        </button>
                    </div>
                    <div className={"product-meta"}>
                        <div className={"product-rating"}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" strokeWidth={"0.5"}>
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" strokeWidth="0.5">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" strokeWidth="0.5">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" strokeWidth="0.5">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" strokeWidth="0.5">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            <span className={"rating-count"}>128 Reviews</span>
                        </div>
                        <div className={`product-stock ${inStock ? "" : "notInStock"}`}>{inStock ? "in Stock" : "not In Stock"}</div>
                    </div>
                </div>
            </div>
        )
    }
}
ProductCard.defaultProps = {
    name: "ProductCard",
    isPremium: false,
    inStock: true
}

export default ProductCard;
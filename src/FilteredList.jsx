import React, { Component } from 'react';
import './FilteredList.css';

class FilteredList extends Component {
    constructor(props) {
        super(props);

        this.state = {
            search: "",
            type: "All"
        };
    }

    onSearch = (event) => {
        this.setState({
            search: event.target.value
        });
    }

    onFilter = (event) => {
        this.setState({
            type: event.target.value
        });
    }

    filterItem = (item) => {
        const search = this.state.search.trim().toLowerCase();
        const matchesSearch = item.name
            .toLowerCase()
            .includes(search);

        const matchesType = this.state.type === "All"
            || item.type === this.state.type;

        return matchesSearch && matchesType;
    }

    render() {
        const filteredItems = this.props.items.filter(this.filterItem);

        return (
            <div className="filtered-list">
                <div className="filtered-list__heading">
                    <h2>Filtered List</h2>
                </div>

                <div className="filtered-list__controls">
                    <div className="filtered-list__field">
                        <label htmlFor="produce-search">Search by name</label>
                        <input
                            id="produce-search"
                            type="text"
                            placeholder="Search “carrot”"
                            aria-label="Search produce"
                            value={this.state.search}
                            onChange={this.onSearch}
                        />
                    </div>

                    <div className="filtered-list__field">
                        <label htmlFor="produce-type">Filter by category</label>
                        <select
                            id="produce-type"
                            aria-label="Filter by category"
                            value={this.state.type}
                            onChange={this.onFilter}
                        >
                            <option value="All">All</option>
                            <option value="Fruit">Fruit</option>
                            <option value="Vegetable">Vegetables</option>
                        </select>
                    </div>
                </div>

                <ul className="filtered-list__items" aria-label="Produce results">
                    {filteredItems.map((item) => (
                        <li
                            className={`filtered-list__item filtered-list__item--${item.type.toLowerCase()}`}
                            key={item.name}
                        >
                            {item.name} - {item.type}
                        </li>
                    ))}
                </ul>
                {filteredItems.length === 0 && (
                    <p className="filtered-list__empty" role="status">
                        No matches found. 
                    </p>
                )}
            </div>
        );
    }
}

export default FilteredList;
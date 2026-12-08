import React, { Component } from 'react';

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
                <h2>Produce List</h2>

                <input
                    type="text"
                    placeholder="Search produce..."
                    aria-label="Search produce"
                    value={this.state.search}
                    onChange={this.onSearch}
                />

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

                <ul aria-label="Produce results">
                    {filteredItems.map((item) => (
                        <li key={item.name}>
                            {item.name} - {item.type}
                        </li>
                    ))}
                </ul>
            </div>
        );
    }
}

export default FilteredList;
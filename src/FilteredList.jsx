import React, { Component } from 'react';
import { DropdownButton, Dropdown } from 'react-bootstrap';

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
            search: event.target.value.trim().toLowerCase()
        });
    }

    onFilter = (eventKey) => {
        this.setState({
            type: eventKey
        });
    }

    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(this.state.search);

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
                    onChange={this.onSearch}
                />

                <DropdownButton
                    id="produce-type"
                    title="Filter"
                    onSelect={this.onFilter}
                >
                    <Dropdown.Item eventKey="All">All</Dropdown.Item>
                    <Dropdown.Item eventKey="Fruit">Fruit</Dropdown.Item>
                    <Dropdown.Item eventKey="Vegetable">
                        Vegetables
                    </Dropdown.Item>
                </DropdownButton>

                <ul>
                    {filteredItems.map((item, index) => (
                        <li key={index}>
                            {item.name} - {item.type}
                        </li>
                    ))}
                </ul>
            </div>
        );
    }
}

export default FilteredList;
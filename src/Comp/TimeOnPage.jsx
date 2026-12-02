import React from 'react';
class TimeOnPage extends React.Component {
    constructor(props) {
        super(props);
        this.state = {timeOnPage: 0};
    }
    componentDidMount() {
        const interval = setInterval(() => {
            this.setState(prevState => ({
                timeOnPage: prevState.timeOnPage + 1
            }));
        }, 1000);
        this.interval = interval;
    }
    componentWillUnmount() {
        clearInterval(this.interval);
    }
    render() {
        return (
            <div>Time on page: {new Date(this.state.timeOnPage * 1000).toUTCString().substring(20, 25)} </div>
        );
    }
}
export default TimeOnPage;
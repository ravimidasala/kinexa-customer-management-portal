
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Nav from "./Nav";
import InsertCustomer from "./InsertCustomer";
import GetCustomer from "./GetCustomer";
import EditCustomer from "./EditCustomer";

export default function Routing() {
    return (
        <Router>
            <Nav />

            <Routes>
                <Route
                    path="/"
                    element={<InsertCustomer />}
                />

                <Route
                    path="/get"
                    element={<GetCustomer />}
                />

                <Route
                    path="/edit/:id"
                    element={<EditCustomer />}
                />

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />
            </Routes>
        </Router>
    );
}

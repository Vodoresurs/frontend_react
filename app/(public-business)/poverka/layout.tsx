export default function PoverkaLayout ({children}: {
    children: React.ReactNode;
}) {
    return (
        <div>
            <h2>POVERKA</h2>
            {children}
        </div>
    );
}
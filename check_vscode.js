import * as Si from 'react-icons/si';

const icons = Object.keys(Si);
const vscodeIcons = icons.filter(i => i.toLowerCase().includes('visual') || i.toLowerCase().includes('vscode'));
console.log('VS Code related icons:', vscodeIcons);

import * as Si from 'react-icons/si';

const icons = Object.keys(Si);
console.log('Total icons:', icons.length);

const search = ['Visual', 'Code', 'Aws', 'Amazon'];
search.forEach(term => {
    console.log(`\nIcons matching "${term}":`);
    icons.filter(i => i.toLowerCase().includes(term.toLowerCase())).forEach(i => console.log(i));
});

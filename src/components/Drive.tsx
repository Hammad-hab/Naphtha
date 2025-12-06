import { Box, Text } from "ink";
import React from "react"
import CFonts from 'cfonts';
import { ReturnObject } from "cfonts/lib/Render";


const TrimmedBigText = ({ text, color }) => {
  const asciiLines = CFonts.render(text, {font:'chrome'}) as ReturnObject
  const lines = asciiLines.string.split('\n').filter(l => l.trim())
  return lines.map((line, key) => <Text key={`text-trimmed-big-${key}`} color={color ? color : 'white'}>{line}</Text>);
};

export default function Drive ({ name='New Drive', active=false, size=0, selected=false}) {
    return <Box flexDirection="column" alignItems="center" paddingLeft={1} paddingRight={1} backgroundColor={selected ? 'cyan' : ''}>
        <TrimmedBigText text={!active ? "G" : "U"} color={selected ? 'black' : 'white'} />
        <Text color={selected ? 'black' : 'white'}>{name}</Text>
        <Text dimColor color={selected ? 'black' : 'white'}>Portable, {size}GB</Text>
    </Box>
}
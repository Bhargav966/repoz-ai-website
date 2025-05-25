
export type NodeColorType = 'blue' | 'purple' | 'red' | 'teal';

export interface NodeColorScheme {
  bg: string;
  light: string;
  border: string;
  text: string;
  line: string;
}

export const getNodeColors = (colorType: NodeColorType | undefined): NodeColorScheme => {
  switch (colorType) {
    case 'blue':
      return {
        bg: 'bg-blue-500',
        light: 'bg-blue-100',
        border: 'border-blue-600',
        text: 'text-white',
        line: 'stroke-blue-500'
      };
    case 'purple':
      return {
        bg: 'bg-purple-500',
        light: 'bg-purple-100',
        border: 'border-purple-600',
        text: 'text-white',
        line: 'stroke-purple-500'
      };
    case 'red':
      return {
        bg: 'bg-red-500',
        light: 'bg-red-100',
        border: 'border-red-600',
        text: 'text-white',
        line: 'stroke-red-500'
      };
    case 'teal':
      return {
        bg: 'bg-teal-500',
        light: 'bg-teal-100',
        border: 'border-teal-600',
        text: 'text-white',
        line: 'stroke-teal-500'
      };
    default:
      return {
        bg: 'bg-purple-500',
        light: 'bg-purple-100',
        border: 'border-purple-600',
        text: 'text-white',
        line: 'stroke-purple-500'
      };
  }
};

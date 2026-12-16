import { registerComponent } from '../core';
import Avatar from './avatar/avatar';
import Button from './button/button';
import Form from './form/form';
import Icon from './icon/icon';
import Input from './input/input';
import Message from './message/message';

registerComponent(Avatar);
registerComponent(Button);
registerComponent(Form);
registerComponent(Icon);
registerComponent(Input);
registerComponent(Message);

export { Avatar, Button, Form, Icon, Input, Message };
export type { AvatarProps } from './avatar/avatar';
export type { ButtonProps } from './button/button';
export type { FormProps, FormValues } from './form/form';
export type { IconProps } from './icon/icon';
export type { InputProps } from './input/input';
export type { MessageProps } from './message/message';

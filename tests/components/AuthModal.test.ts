import { mount } from '@vue/test-utils';
import { expect, test } from 'vitest';
import AuthModal from '~/components/AuthModal.vue';

test('AuthModal renders correctly', () => {
  const wrapper = mount(AuthModal);
  expect(wrapper.find('h2').text()).toBe('Sign In or Sign Up');
  expect(wrapper.findAll('button').length).toBe(5); // 4 providers + close button
});

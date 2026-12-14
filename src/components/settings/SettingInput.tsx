/*
 * Copyright (c) 2025-2026 Velimir Majstorov
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React, { useEffect, useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { PasswordInput } from '../PasswordInput';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { SettingInputProps } from '../../types/settings';

const stylesLocal = {
  iconMargin: { marginEnd: 8 },
  descriptionWrapper: { marginTop: 4 },
  errorText: { marginTop: 4, fontSize: 12 },
} as const;

export const SettingInput: React.FC<SettingInputProps> = ({
  item,
  icon,
  colors,
  styles,
  onValueChange,
  onPress,
}) => {
  const itemIcon = icon;
  const [isFocused, setIsFocused] = useState(false);
  const [displayValue, setDisplayValue] = useState<string>(
    (item.value as string) || '',
  );
  const descriptionContent = item.descriptionNode ?? item.description;

  useEffect(() => {
    // When not focused, always reflect the latest external value.
    if (!isFocused) {
      setDisplayValue((item.value as string) || '');
    }
  }, [item.value, isFocused]);

  // A password field gets the eye toggle; everything else stays a plain input.
  // Doing it here covers every password that reaches the settings list without
  // each section having to know about it.
  const InputControl = item.secureTextEntry ? PasswordInput : TextInput;

  return (
    <View style={[styles.settingItem, item.disabled && styles.disabledItem]}>
      <View style={styles.settingContent}>
        <View style={styles.settingTitleRow}>
          {!!itemIcon && typeof itemIcon === 'object' && (
            <Icon
              name={itemIcon.name}
              size={16}
              color={item.disabled ? colors.textSecondary : colors.primary}
              solid={itemIcon.solid}
              style={stylesLocal.iconMargin}
            />
          )}
          <Text
            style={[styles.settingTitle, item.disabled && styles.disabledText]}
          >
            {item.title}
          </Text>
        </View>
        {descriptionContent &&
          (typeof descriptionContent === 'string' ||
          typeof descriptionContent === 'number' ? (
            <Text
              style={[
                styles.settingDescription,
                item.disabled && styles.disabledText,
              ]}
            >
              {descriptionContent}
            </Text>
          ) : (
            <View style={stylesLocal.descriptionWrapper}>
              {descriptionContent}
            </View>
          ))}
        <InputControl
          style={[
            styles.input,
            item.disabled && styles.disabledInput,
            {
              backgroundColor: colors.surface,
              color: colors.text,
              borderColor: colors.border,
            },
          ]}
          value={displayValue}
          onChangeText={value => {
            setDisplayValue(value);
            onValueChange(value);
          }}
          placeholder={item.placeholder}
          placeholderTextColor={colors.textSecondary}
          keyboardType={item.keyboardType || 'default'}
          editable={!item.disabled}
          returnKeyType={onPress ? 'done' : 'default'}
          submitBehavior={onPress ? 'blurAndSubmit' : 'submit'}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
            // Snap back to the accepted value on blur.
            setDisplayValue((item.value as string) || '');
          }}
          onSubmitEditing={() => {
            if (!item.disabled && onPress) {
              onPress();
            }
          }}
        />
        {!!item.error && (
          <Text style={[stylesLocal.errorText, { color: colors.primary }]}>
            {item.error}
          </Text>
        )}
      </View>
    </View>
  );
};

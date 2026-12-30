import React, { useState } from 'react'
import { HiCheck, HiEye, HiEyeOff, HiX } from 'react-icons/hi'

import cx from '@/helper/cx'

import Spinner from '../spinner'

const TextInput = ({
  label,
  full,
  fit,
  errorMsg,
  leftIcon,
  rightIcon,
  state,
  inputSize = 'md',
  transparent,
  type,
  className,
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div
      className={cx(
        'relative flex h-fit flex-col',
        full ? 'w-full' : '',
        fit ? 'max-w-full' : '',
        className ?? ''
      )}
    >
      {label ? (
        <label className="py-0.5 px-1" htmlFor={rest.name}>
          <span className="text-sm">{label}</span>
          {rest.required ? (
            <span className="text-sm font-semibold text-error">*</span>
          ) : (
            <></>
          )}
        </label>
      ) : (
        <></>
      )}
      <div
        className={cx(
          'flex gap-2',
          full ? 'w-full' : '',
          fit ? 'max-w-full' : ''
        )}
      >
        <input
          className={cx(
            transparent
              ? 'input border-white bg-transparent text-white placeholder:text-white'
              : 'input',
            full ? 'w-full' : '',
            fit ? 'max-w-full' : '',
            errorMsg ? 'input-error' : '',
            inputSize === 'xs'
              ? 'input-xs'
              : inputSize === 'sm'
              ? 'input-sm'
              : inputSize === 'lg'
              ? 'input-lg'
              : 'input-md',
            leftIcon ? 'pl-10' : ''
          )}
          type={
            type === 'password' ? (showPassword ? 'text' : 'password') : type
          }
          {...rest}
        />
      </div>
      {leftIcon ? (
        <div
          className={cx(
            'pointer-events-none absolute top-1/2 left-2 -translate-y-1/2 transform',
            label ? 'pt-[1.65rem]' : '',
            errorMsg ? 'pb-[1.65rem]' : ''
          )}
        >
          {leftIcon}
        </div>
      ) : (
        <></>
      )}

      {rightIcon ? (
        <div
          className={cx(
            'pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 transform',
            label ? 'pt-[1.65rem]' : '',
            errorMsg ? 'pb-[1.65rem]' : ''
          )}
        >
          {rightIcon}
        </div>
      ) : (
        <></>
      )}
      {type === 'password' || state ? (
        <div
          className={cx(
            'pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 transform justify-end',
            label ? 'pt-[1.65rem]' : '',
            errorMsg ? 'pb-[1.65rem]' : ''
          )}
        >
          {type === 'password' ? (
            showPassword ? (
              <HiEyeOff
                className="pointer-events-auto cursor-pointer text-gray-400 transition-all hover:text-gray-500"
                onClick={() => setShowPassword(false)}
              />
            ) : (
              <HiEye
                className="pointer-events-auto cursor-pointer text-gray-400 transition-all hover:text-gray-500"
                onClick={() => setShowPassword(true)}
              />
            )
          ) : state === 'success' ? (
            <HiCheck className="text-success" />
          ) : state === 'error' ? (
            <HiX className="text-error" />
          ) : state === 'loading' ? (
            <Spinner color="gray" />
          ) : (
            <></>
          )}
        </div>
      ) : (
        <></>
      )}
      {errorMsg ? (
        <label className="py-0.5 px-1">
          <span className="text-sm text-error">{errorMsg}</span>
        </label>
      ) : (
        <></>
      )}
    </div>
  )
}

export default TextInput

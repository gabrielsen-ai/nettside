import { useState, Children, useRef, useLayoutEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const stepVariants = {
  enter: (dir) => ({
    x: dir >= 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: '0%',
    opacity: 1,
  },
  exit: (dir) => ({
    x: dir >= 0 ? '-50%' : '50%',
    opacity: 0,
  }),
}

function StepIndicator({ step, currentStep, onClickStep, disableStepIndicators }) {
  const status =
    currentStep === step ? 'active' : currentStep < step ? 'inactive' : 'complete'

  const handleClick = () => {
    if (step !== currentStep && !disableStepIndicators) onClickStep(step)
  }

  return (
    <motion.button
      type="button"
      className="relative cursor-pointer outline-none"
      onClick={handleClick}
      animate={status}
    >
      <motion.div
        className="flex h-10 w-10 items-center justify-center rounded-full font-heading font-semibold text-sm"
        variants={{
          inactive: { backgroundColor: '#F1F5F9', color: '#64748B' },
          active: { backgroundColor: '#2563EB', color: '#FFFFFF' },
          complete: { backgroundColor: '#2563EB', color: '#FFFFFF' },
        }}
        transition={{ duration: 0.3 }}
      >
        {status === 'complete' ? (
          <CheckIcon />
        ) : status === 'active' ? (
          <motion.div
            className="h-2.5 w-2.5 rounded-full bg-white"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2 }}
          />
        ) : (
          <span>{step}</span>
        )}
      </motion.div>
    </motion.button>
  )
}

function StepConnector({ isComplete }) {
  return (
    <div className="relative mx-2 h-0.5 flex-1 overflow-hidden rounded bg-border-light">
      <motion.div
        className="absolute left-0 top-0 h-full bg-primary"
        initial={false}
        animate={{
          width: isComplete ? '100%' : '0%',
        }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      />
    </div>
  )
}

function SlideTransition({ children, direction, onHeightReady }) {
  const containerRef = useRef(null)

  useLayoutEffect(() => {
    if (containerRef.current) onHeightReady(containerRef.current.offsetHeight)
  }, [children, onHeightReady])

  return (
    <motion.div
      ref={containerRef}
      custom={direction}
      variants={stepVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function StepContentWrapper({ isCompleted, currentStep, direction, children, className }) {
  const [parentHeight, setParentHeight] = useState(0)

  return (
    <motion.div
      className={`relative overflow-hidden ${className || ''}`}
      animate={{ height: parentHeight > 0 ? parentHeight : 'auto' }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <AnimatePresence initial={false} mode="popLayout" custom={direction}>
        {!isCompleted && (
          <SlideTransition
            key={currentStep}
            direction={direction}
            onHeightReady={(h) => setParentHeight(h)}
          >
            {children}
          </SlideTransition>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function CheckIcon() {
  return (
    <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 13l4 4L19 7"
      />
    </svg>
  )
}

export function Step({ children }) {
  return <div className="px-6 pb-2 md:px-8">{children}</div>
}

export default function Stepper({
  children,
  initialStep = 1,
  onStepChange = () => {},
  onFinalStepCompleted = () => {},
  backButtonText = 'Tilbake',
  nextButtonText = 'Neste',
  disableStepIndicators = false,
  renderStepIndicator,
  stepLabels = [],
}) {
  const [currentStep, setCurrentStep] = useState(initialStep)
  const [direction, setDirection] = useState(0)
  const stepsArray = Children.toArray(children)
  const totalSteps = stepsArray.length
  const isCompleted = currentStep > totalSteps
  const isLastStep = currentStep === totalSteps

  const updateStep = (newStep) => {
    setCurrentStep(newStep)
    if (newStep > totalSteps) {
      onFinalStepCompleted()
    } else {
      onStepChange(newStep)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setDirection(-1)
      updateStep(currentStep - 1)
    }
  }

  const handleNext = () => {
    if (!isLastStep) {
      setDirection(1)
      updateStep(currentStep + 1)
    }
  }

  const handleComplete = () => {
    setDirection(1)
    updateStep(totalSteps + 1)
  }

  return (
    <div className="flex flex-col w-full">
      {/* Step indicators */}
      <div className="flex w-full items-center px-6 pt-6 pb-4 md:px-8 md:pt-8">
        {stepsArray.map((_, index) => {
          const stepNumber = index + 1
          const isNotLastStep = index < totalSteps - 1
          return (
            <div key={stepNumber} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                {renderStepIndicator ? (
                  renderStepIndicator({
                    step: stepNumber,
                    currentStep,
                    onStepClick: (clicked) => {
                      setDirection(clicked > currentStep ? 1 : -1)
                      updateStep(clicked)
                    },
                  })
                ) : (
                  <StepIndicator
                    step={stepNumber}
                    currentStep={currentStep}
                    disableStepIndicators={disableStepIndicators}
                    onClickStep={(clicked) => {
                      setDirection(clicked > currentStep ? 1 : -1)
                      updateStep(clicked)
                    }}
                  />
                )}
                {stepLabels[index] && (
                  <span className="text-[11px] font-medium text-text-muted/60 hidden sm:block whitespace-nowrap">
                    {stepLabels[index]}
                  </span>
                )}
              </div>
              {isNotLastStep && <StepConnector isComplete={currentStep > stepNumber} />}
            </div>
          )
        })}
      </div>

      {/* Step content */}
      <StepContentWrapper
        isCompleted={isCompleted}
        currentStep={currentStep}
        direction={direction}
      >
        {stepsArray[currentStep - 1]}
      </StepContentWrapper>

      {/* Footer navigation */}
      {!isCompleted && (
        <div className="px-6 pb-6 md:px-8 md:pb-8">
          <div className={`mt-4 flex ${currentStep !== 1 ? 'justify-between' : 'justify-end'}`}>
            {currentStep !== 1 && (
              <motion.button
                type="button"
                onClick={handleBack}
                whileHover={{ x: -2 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-lg px-5 py-2.5 text-sm font-medium text-text-muted transition-colors hover:text-text cursor-pointer"
              >
                {backButtonText}
              </motion.button>
            )}
            <motion.button
              type="button"
              onClick={isLastStep ? handleComplete : handleNext}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary-dark glow cursor-pointer"
            >
              {isLastStep ? 'Fullfør' : nextButtonText}
            </motion.button>
          </div>
        </div>
      )}
    </div>
  )
}

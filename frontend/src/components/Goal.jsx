import React from 'react'
import MadeGoal from './MadeGoal'
import MissedGoal from './MissedGoal'

const Goal = (props) => {
  return (
    <div>
      <>
      {props.isGoal ? <MadeGoal /> : <MissedGoal/>}
      </>
    </div>
  )
}

export default Goal

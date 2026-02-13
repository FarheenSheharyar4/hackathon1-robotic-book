import clsx from 'clsx';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Module 1: The Robotic Nervous System',
    description: (
      <>
        Master ROS 2 fundamentals — build Python-based robot agents that
        communicate via topics, services, and actions on a URDF-described
        humanoid robot.
      </>
    ),
    link: '/docs/category/module-1-the-robotic-nervous-system-ros-2',
  },
  {
    title: 'Module 2: The Digital Twin',
    description: (
      <>
        Create physics-accurate simulated environments with Gazebo and Unity.
        Model LiDAR, depth cameras, and IMU sensors that generate realistic
        data streams.
      </>
    ),
    link: '/docs/category/module-2-the-digital-twin-gazebo--unity',
  },
  {
    title: 'Module 3: The AI-Robot Brain',
    description: (
      <>
        Leverage NVIDIA Isaac Sim for photorealistic simulation, synthetic
        data generation, perception pipelines, and autonomous navigation
        with Nav2.
      </>
    ),
    link: '/docs/category/module-3-the-ai-robot-brain-nvidia-isaac',
  },
  {
    title: 'Module 4: VLA & Autonomous Humanoid',
    description: (
      <>
        Build a conversational autonomous humanoid — voice commands via
        Whisper, LLM-based cognitive planning, multimodal perception, and
        a full capstone integration.
      </>
    ),
    link: '/docs/category/module-4-vision-language-action--autonomous-humanoid',
  },
];

function Feature({title, description, link}) {
  return (
    <div className={clsx('col col--6')}>
      <div className="padding-horiz--md padding-vert--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
        <Link className="button button--primary button--sm" to={link}>
          Explore Module
        </Link>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
